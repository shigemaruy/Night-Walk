// shared-config.js
window.NW_CONFIG = {
  STORAGE_KEY: "nw_route_config",

  // サーバー上の config.json の場所（サブフォルダからの相対パスに対応）
  load: function(configUrl, defaultRoute, callback) {
    var self = this;
    fetch(configUrl + "?t=" + Date.now(), { cache: "no-store" })
      .then(function(r) {
        if (!r.ok) throw new Error("fetch failed");
        return r.json();
      })
      .then(function(data) {
        // 最新の config.json を取得できたら端末にもバックアップ保存
        try {
          localStorage.setItem(self.STORAGE_KEY, JSON.stringify(data));
        } catch(e) {}
        callback(data);
      })
      .catch(function() {
        // 圏外・取得失敗時は端末のバックアップを使う
        try {
          var saved = localStorage.getItem(self.STORAGE_KEY);
          if (saved) {
            callback(JSON.parse(saved));
            return;
          }
        } catch(e) {}
        // それもなければ初期値
        callback(defaultRoute);
      });
  }
};