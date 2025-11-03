
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.Ba0kryUm.js","/cdn/shopifycloud/checkout-web/assets/c1/app.BTSv6d-3.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en.UXHC-FjC.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.CXpMdSoo.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.BED4JKQH.js","/cdn/shopifycloud/checkout-web/assets/c1/RememberMeDescriptionText.DrLJIc9M.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.e7mZhwXa.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentButtons.BG47O96K.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblemsLineItemList.DwiTJmLy.js","/cdn/shopifycloud/checkout-web/assets/c1/DeliveryMethodSelectorSection.DpvaEfM5.js","/cdn/shopifycloud/checkout-web/assets/c1/useEditorShopPayNavigation.tmD3cmD4.js","/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment.8fS74ln2.js","/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice.DW3Om18s.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.BnllCDQm.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.2z-KWtZb.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.CY3NDc1_.js","/cdn/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.C0uZXEcj.js","/cdn/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.CHywrATV.js","/cdn/shopifycloud/checkout-web/assets/c1/index.DqdNSX5G.js","/cdn/shopifycloud/checkout-web/assets/c1/PayButtonSection.B_rL1uKR.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.Du6SSCMk.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.Dx_lrSVd.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/DeliveryMethodSelectorSection.BvrdqG-K.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.WW3cs_z5.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useEditorShopPayNavigation.CBpWLJzT.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.CKAakmU8.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0026/6544/7536/files/WhatsApp_Image_2025-07-01_at_6.26.47_PM_x320.jpg?v=1751374662"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  