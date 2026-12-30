'use strict';
(function(){
 const config=window.FARDA_CONFIG, button=document.getElementById('groupButton'), placeholder=document.getElementById('groupPlaceholder');
 const preview=config.previewMode||new URLSearchParams(location.search).get('preview')==='1';
 document.getElementById('thanksPreview').hidden=!preview;
 if (/^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+/.test(config.groupUrl)) {
   button.href=config.groupUrl;button.removeAttribute('aria-disabled');placeholder.hidden=true;
 }
})();
