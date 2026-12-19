/**
 * tasteProfile.js — Hồ sơ khẩu vị (chạy hoàn toàn nền)
 *
 * Module này KHÔNG hiển thị bất kỳ giao diện nào.
 * Nó lắng nghe hành vi vuốt của người dùng ở tính năng Tinder chọn món,
 * ghi nhớ món nào được thích / bỏ qua, rồi cung cấp dữ liệu đó cho
 * trợ lý AI gợi ý ở Trang 1.
 *
 * Cấu trúc dữ liệu lưu trong localStorage (khoá: apppkl_taste_profile):
 * {
 *   liked:   { [dishName]: count }   // số lần vuốt THÍCH theo tên món
 *   skipped: { [dishName]: count }   // số lần vuốt BỎ QUA theo tên món
 *   catLiked:   { [category]: count } // tổng lượt thích theo loại hình quán
 *   catSkipped: { [category]: count } // tổng lượt bỏ qua theo loại hình quán
 *   lastUpdated: {number}             // timestamp lần cập nhật cuối
 * }
 *
 * Quy tắc:
 * - Chỉ ghi nhận khi người dùng chủ động vuốt (không tự ghi).
 * - Không ghi tên/email hay bất kỳ thông tin định danh cá nhân nào.
 * - Chỉ dùng để điều chỉnh thứ tự gợi ý, không loại bỏ quán nào hoàn toàn.
 * - Trọng số khẩu vị tối đa là +3 điểm/quán để không lấn át các tiêu chí khác.
 */

var TasteProfile = (function () {

  var STORAGE_KEY = 'apppkl_taste_profile';

  // Trọng số tối đa cộng thêm vào điểm AI cho một quán
  var MAX_BOOST = 3;

  // ----------------------------------------------------------------
  // Đọc / ghi hồ sơ
  // ----------------------------------------------------------------

  function _load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return _empty();
      var parsed = JSON.parse(raw);
      // Đảm bảo đủ trường (phòng trường hợp cấu trúc cũ)
      return {
        liked:       parsed.liked       || {},
        skipped:     parsed.skipped     || {},
        catLiked:    parsed.catLiked    || {},
        catSkipped:  parsed.catSkipped  || {},
        lastUpdated: parsed.lastUpdated || 0,
      };
    } catch (e) {
      return _empty();
    }
  }

  function _save(profile) {
    try {
      profile.lastUpdated = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      // localStorage đầy hoặc bị chặn → bỏ qua yên lặng
    }
  }

  function _empty() {
    return { liked: {}, skipped: {}, catLiked: {}, catSkipped: {}, lastUpdated: 0 };
  }

  function _inc(obj, key, amount) {
    if (!key) return;
    obj[key] = (obj[key] || 0) + (amount || 1);
  }

  // ----------------------------------------------------------------
  // Public API
  // ----------------------------------------------------------------

  /**
   * Ghi nhận một lần vuốt từ Tinder chọn món.
   *
   * @param {Object}  dish  - object món ăn từ ALL_DISHES trong tinder.js
   *                          cần có: dish.name, dish.category
   * @param {boolean} liked - true = vuốt phải (thích), false = vuốt trái (bỏ qua)
   */
  function recordVote(dish, liked) {
    if (!dish || typeof dish.name !== 'string') return;

    var profile = _load();
    var dishKey = dish.name.trim().toLowerCase();
    var catKey  = (dish.category || '').trim();

    if (liked) {
      _inc(profile.liked,    dishKey);
      _inc(profile.catLiked, catKey);
    } else {
      _inc(profile.skipped,    dishKey);
      _inc(profile.catSkipped, catKey);
    }

    _save(profile);
  }

  /**
   * Tăng điểm cho các quán trong danh sách scored dựa trên hồ sơ khẩu vị.
   * Hàm này KHÔNG loại bỏ quán nào, chỉ cộng thêm điểm khẩu vị.
   *
   * @param {Array} scored - mảng { r: restaurant, score: number }
   *                         (cùng cấu trúc với aiFilterInPool trong result.js)
   * @returns {Array}        mảng đã cộng điểm khẩu vị (vẫn giữ nguyên cấu trúc)
   */
  function boostByProfile(scored) {
    var profile = _load();

    // Nếu chưa có dữ liệu → trả về nguyên
    if (!profile.lastUpdated) return scored;

    // Tính tổng lượt thích để chuẩn hoá
    var totalLikes = Object.values(profile.catLiked).reduce(function (s, v) { return s + v; }, 0);
    if (totalLikes === 0) return scored;

    return scored.map(function (item) {
      if (item.score < 0) return item;   // quán đã bị loại (ngân sách) → không đụng

      var r       = item.r;
      var catKey  = (r.category || '').trim();
      var boost   = 0;

      // Cộng điểm theo loại hình quán người dùng hay thích
      var catLikes   = profile.catLiked[catKey]   || 0;
      var catSkips   = profile.catSkipped[catKey] || 0;
      var catNet     = catLikes - catSkips * 0.5;  // bỏ qua tính một nửa trọng lượng
      if (catNet > 0) {
        // Chuẩn hoá: tối đa MAX_BOOST điểm khi catNet = totalLikes
        boost += Math.min((catNet / totalLikes) * MAX_BOOST, MAX_BOOST);
      }

      // Cộng thêm nếu từng thích món cụ thể trong menu quán này
      r.menu.forEach(function (m) {
        var mKey   = m.name.trim().toLowerCase();
        var mLikes = profile.liked[mKey]   || 0;
        var mSkips = profile.skipped[mKey] || 0;
        var mNet   = mLikes - mSkips * 0.5;
        if (mNet > 0) {
          boost += Math.min(mNet * 0.5, 1);   // tối đa +1 điểm mỗi món
        }
      });

      return { r: r, score: item.score + boost };
    });
  }

  /**
   * Trả về tóm tắt hồ sơ dưới dạng chuỗi để debug (không hiện cho người dùng).
   * Gọi TasteProfile.debug() trong console trình duyệt để xem.
   */
  function debug() {
    var p = _load();
    console.group('[TasteProfile] Hồ sơ khẩu vị hiện tại');
    console.log('Thích (món):', p.liked);
    console.log('Bỏ qua (món):', p.skipped);
    console.log('Thích (loại hình):', p.catLiked);
    console.log('Bỏ qua (loại hình):', p.catSkipped);
    console.log('Cập nhật lần cuối:', p.lastUpdated ? new Date(p.lastUpdated).toLocaleString('vi-VN') : 'chưa có');
    console.groupEnd();
    return p;
  }

  /**
   * Xoá toàn bộ hồ sơ khẩu vị.
   * Dùng trong console: TasteProfile.reset()
   */
  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[TasteProfile] Đã xoá hồ sơ khẩu vị.');
  }

  // ----------------------------------------------------------------
  // Xuất API
  // ----------------------------------------------------------------
  return {
    recordVote:      recordVote,
    boostByProfile:  boostByProfile,
    debug:           debug,
    reset:           reset,
  };

})();
