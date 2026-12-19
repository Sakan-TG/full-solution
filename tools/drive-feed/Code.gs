/**
 * Sakan website — Drive feed (Google Apps Script web app)
 *
 * Reads the Drive folder "🌐 موقع سكن - أي حاجة هنا بتظهر على الموقع"
 * and returns the list of its photos/videos as JSON for the website.
 *
 * - Read-only: it never changes, moves or deletes anything in Drive.
 * - Only files shared "Anyone with the link" are returned (private files are skipped).
 * - Subfolder number decides where a file shows on the site (see CATS).
 * - Result is cached for 5 minutes.
 */

var ROOT_FOLDER_ID = '16x69MBZtPZyER3S9vKQy60lMZupJ2gam';

// subfolder number -> site category
var CATS = {
  '01': 'living',   // ركنة المعيشة
  '02': 'master',   // غرفة النوم الرئيسية
  '03': 'extra',    // غرفة النوم الإضافية
  '04': 'kitchen',  // المطبخ
  '05': 'bath',     // الحمام
  '06': 'tv',       // وحدة التلفزيون
  '07': 'dining',   // السفرة
  '08': 'wardrobe', // مرايات ودواليب
  '09': 'decor',    // تفاصيل وديكور
  '10': 'videos'    // فيديوهات من تنفيذنا
};

function doGet() {
  var cache = CacheService.getScriptCache();
  var json = cache.get('feed');
  if (!json) {
    json = JSON.stringify(buildFeed());
    try { cache.put('feed', json, 300); } catch (e) {}
  }
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}

function buildFeed() {
  var out = { updated: new Date().toISOString(), photos: [], videos: [] };
  var subs = DriveApp.getFolderById(ROOT_FOLDER_ID).getFolders();
  while (subs.hasNext()) {
    var folder = subs.next();
    var cat = CATS[folder.getName().trim().substring(0, 2)];
    if (!cat) continue;
    var files = folder.getFiles();
    while (files.hasNext()) {
      var f = files.next();
      if (f.isTrashed()) continue;
      var access = f.getSharingAccess();
      if (access !== DriveApp.Access.ANYONE_WITH_LINK && access !== DriveApp.Access.ANYONE) continue;
      var mime = f.getMimeType() || '';
      var item = {
        id: f.getId(),
        name: f.getName().replace(/\.[^.]+$/, ''),
        note: f.getDescription() || '',
        time: f.getDateCreated().getTime()
      };
      if (cat === 'videos' && mime.indexOf('video/') === 0) out.videos.push(item);
      else if (cat !== 'videos' && mime.indexOf('image/') === 0) { item.cat = cat; out.photos.push(item); }
    }
  }
  var newestFirst = function (a, b) { return b.time - a.time; };
  out.photos.sort(newestFirst);
  out.videos.sort(newestFirst);
  return out;
}

// Run this once from the editor to check everything works (see "Execution log").
function test() {
  Logger.log(JSON.stringify(buildFeed(), null, 2));
}
