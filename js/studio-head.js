/* Events are only kept in the page. This page uses a wallet, so it loads no tag manager. */
window.ohTrack=function(e,p){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:e},p||{}))}catch(_){}};
document.addEventListener('click',function(ev){var a=ev.target&&ev.target.closest&&ev.target.closest('a[href]');if(!a)return;var h=a.href||'';
 try{if(/pancakeswap\.finance|app\.uniswap\.org|lfj\.gg|traderjoexyz\.com/.test(h))ohTrack('add_liquidity_click',{dex:new URL(h).hostname});
 else if(/\.(xlsx|csv|pptx|json)(\?|$)/i.test(h))ohTrack('file_download_click',{file_name:h.split('/').pop().split('?')[0]});}catch(_){}},true);
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
