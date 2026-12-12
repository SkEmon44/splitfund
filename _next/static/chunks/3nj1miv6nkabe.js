(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,[35371,44503,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072),s=t.i(91641),r=t.i(64623),o=t.i(2190),n=t.i(40697);let l=n.m`
  :host {
    display: flex;
    width: inherit;
    height: inherit;
  }
`;var c=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let h=class extends e.f{render(){return this.style.cssText=`
      flex-direction: ${this.flexDirection};
      flex-wrap: ${this.flexWrap};
      flex-basis: ${this.flexBasis};
      flex-grow: ${this.flexGrow};
      flex-shrink: ${this.flexShrink};
      align-items: ${this.alignItems};
      justify-content: ${this.justifyContent};
      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};
      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};
      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};
      padding-top: ${this.padding&&r.f.getSpacingStyles(this.padding,0)};
      padding-right: ${this.padding&&r.f.getSpacingStyles(this.padding,1)};
      padding-bottom: ${this.padding&&r.f.getSpacingStyles(this.padding,2)};
      padding-left: ${this.padding&&r.f.getSpacingStyles(this.padding,3)};
      margin-top: ${this.margin&&r.f.getSpacingStyles(this.margin,0)};
      margin-right: ${this.margin&&r.f.getSpacingStyles(this.margin,1)};
      margin-bottom: ${this.margin&&r.f.getSpacingStyles(this.margin,2)};
      margin-left: ${this.margin&&r.f.getSpacingStyles(this.margin,3)};
    `,i.c`<slot></slot>`}};h.styles=[s.e,l],c([(0,a.f)()],h.prototype,"flexDirection",void 0),c([(0,a.f)()],h.prototype,"flexWrap",void 0),c([(0,a.f)()],h.prototype,"flexBasis",void 0),c([(0,a.f)()],h.prototype,"flexGrow",void 0),c([(0,a.f)()],h.prototype,"flexShrink",void 0),c([(0,a.f)()],h.prototype,"alignItems",void 0),c([(0,a.f)()],h.prototype,"justifyContent",void 0),c([(0,a.f)()],h.prototype,"columnGap",void 0),c([(0,a.f)()],h.prototype,"rowGap",void 0),c([(0,a.f)()],h.prototype,"gap",void 0),c([(0,a.f)()],h.prototype,"padding",void 0),c([(0,a.f)()],h.prototype,"margin",void 0),h=c([(0,o.f)("wui-flex")],h),t.s([],44503),t.s([],35371)},95757,t=>{t.i(37984),t.s([])},29790,26964,60025,36441,52283,37984,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072);let{I:s}=i.e,r={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},o=t=>(...e)=>({_$litDirective$:t,values:e});class n{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}t.s(["C",0,n,"x",0,r,"l",0,o],26964);let l=(t,e)=>{let i=t._$AN;if(void 0===i)return!1;for(let t of i)t._$AO?.(e,!1),l(t,e);return!0},c=t=>{let e,i;do{if(void 0===(e=t._$AM))break;(i=e._$AN).delete(t),t=e}while(0===i?.size)},h=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(void 0===i)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),d(e)}};function p(t){void 0!==this._$AN?(c(this),this._$AM=t,h(this)):this._$AM=t}function u(t,e=!1,i=0){let a=this._$AH,s=this._$AN;if(void 0!==s&&0!==s.size)if(e)if(Array.isArray(a))for(let t=i;t<a.length;t++)l(a[t],!1),c(a[t]);else null!=a&&(l(a,!1),c(a));else l(this,t)}let d=t=>{t.type==r.CHILD&&(t._$AP??=u,t._$AQ??=p)};class g extends n{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),h(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(l(this,t),c(this))}setValue(t){if(void 0===this._$Ct.strings)this._$Ct._$AI(t,this);else{let e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}t.s(["f",0,g],60025);class v{constructor(t){this.G=t}disconnect(){this.G=void 0}reconnect(t){this.G=t}deref(){return this.G}}class f{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(t=>this.Z=t)}resume(){this.Z?.(),this.Y=this.Z=void 0}}let m=t=>null!==t&&("object"==typeof t||"function"==typeof t)&&"function"==typeof t.then,w=o(class extends g{constructor(){super(...arguments),this._$Cwt=0x3fffffff,this._$Cbt=[],this._$CK=new v(this),this._$CX=new f}render(...t){return t.find(t=>!m(t))??i.r}update(t,e){let a=this._$Cbt,s=a.length;this._$Cbt=e;let r=this._$CK,o=this._$CX;this.isConnected||this.disconnected();for(let t=0;t<e.length&&!(t>this._$Cwt);t++){let i=e[t];if(!m(i))return this._$Cwt=t,i;t<s&&i===a[t]||(this._$Cwt=0x3fffffff,s=0,Promise.resolve(i).then(async t=>{for(;o.get();)await o.get();let e=r.deref();if(void 0!==e){let a=e._$Cbt.indexOf(i);a>-1&&a<e._$Cwt&&(e._$Cwt=a,e.setValue(t))}}))}return i.r}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}}),y=new class{constructor(){this.cache=new Map}set(t,e){this.cache.set(t,e)}get(t){return this.cache.get(t)}has(t){return this.cache.has(t)}delete(t){this.cache.delete(t)}clear(){this.cache.clear()}};var b=t.i(91641),k=t.i(2190),j=t.i(40697);let x=j.m`
  :host {
    display: flex;
    aspect-ratio: var(--local-aspect-ratio);
    color: var(--local-color);
    width: var(--local-width);
  }

  svg {
    width: inherit;
    height: inherit;
    object-fit: contain;
    object-position: center;
  }

  .fallback {
    width: var(--local-width);
    height: var(--local-height);
  }
`;var $=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let S={add:async()=>(await t.A(63271)).addSvg,allWallets:async()=>(await t.A(24653)).allWalletsSvg,arrowBottomCircle:async()=>(await t.A(1105)).arrowBottomCircleSvg,appStore:async()=>(await t.A(43906)).appStoreSvg,apple:async()=>(await t.A(92018)).appleSvg,arrowBottom:async()=>(await t.A(81512)).arrowBottomSvg,arrowLeft:async()=>(await t.A(22760)).arrowLeftSvg,arrowRight:async()=>(await t.A(73656)).arrowRightSvg,arrowTop:async()=>(await t.A(20021)).arrowTopSvg,bank:async()=>(await t.A(35564)).bankSvg,browser:async()=>(await t.A(5919)).browserSvg,card:async()=>(await t.A(55607)).cardSvg,checkmark:async()=>(await t.A(78015)).checkmarkSvg,checkmarkBold:async()=>(await t.A(35380)).checkmarkBoldSvg,chevronBottom:async()=>(await t.A(45359)).chevronBottomSvg,chevronLeft:async()=>(await t.A(9456)).chevronLeftSvg,chevronRight:async()=>(await t.A(17307)).chevronRightSvg,chevronTop:async()=>(await t.A(35195)).chevronTopSvg,chromeStore:async()=>(await t.A(56002)).chromeStoreSvg,clock:async()=>(await t.A(79015)).clockSvg,close:async()=>(await t.A(41373)).closeSvg,compass:async()=>(await t.A(48761)).compassSvg,coinPlaceholder:async()=>(await t.A(39669)).coinPlaceholderSvg,copy:async()=>(await t.A(46362)).copySvg,cursor:async()=>(await t.A(9241)).cursorSvg,cursorTransparent:async()=>(await t.A(56749)).cursorTransparentSvg,desktop:async()=>(await t.A(79745)).desktopSvg,disconnect:async()=>(await t.A(22669)).disconnectSvg,discord:async()=>(await t.A(19419)).discordSvg,etherscan:async()=>(await t.A(88063)).etherscanSvg,extension:async()=>(await t.A(87019)).extensionSvg,externalLink:async()=>(await t.A(58756)).externalLinkSvg,facebook:async()=>(await t.A(42488)).facebookSvg,farcaster:async()=>(await t.A(62524)).farcasterSvg,filters:async()=>(await t.A(653)).filtersSvg,github:async()=>(await t.A(64534)).githubSvg,google:async()=>(await t.A(90944)).googleSvg,helpCircle:async()=>(await t.A(78502)).helpCircleSvg,image:async()=>(await t.A(8998)).imageSvg,id:async()=>(await t.A(18706)).idSvg,infoCircle:async()=>(await t.A(7191)).infoCircleSvg,lightbulb:async()=>(await t.A(58093)).lightbulbSvg,mail:async()=>(await t.A(43063)).mailSvg,mobile:async()=>(await t.A(23500)).mobileSvg,more:async()=>(await t.A(14358)).moreSvg,networkPlaceholder:async()=>(await t.A(6778)).networkPlaceholderSvg,nftPlaceholder:async()=>(await t.A(60579)).nftPlaceholderSvg,off:async()=>(await t.A(91205)).offSvg,playStore:async()=>(await t.A(10931)).playStoreSvg,plus:async()=>(await t.A(1121)).plusSvg,qrCode:async()=>(await t.A(39256)).qrCodeIcon,recycleHorizontal:async()=>(await t.A(45974)).recycleHorizontalSvg,refresh:async()=>(await t.A(13227)).refreshSvg,search:async()=>(await t.A(28297)).searchSvg,send:async()=>(await t.A(77579)).sendSvg,swapHorizontal:async()=>(await t.A(56527)).swapHorizontalSvg,swapHorizontalMedium:async()=>(await t.A(79333)).swapHorizontalMediumSvg,swapHorizontalBold:async()=>(await t.A(59035)).swapHorizontalBoldSvg,swapHorizontalRoundedBold:async()=>(await t.A(47333)).swapHorizontalRoundedBoldSvg,swapVertical:async()=>(await t.A(87583)).swapVerticalSvg,telegram:async()=>(await t.A(95609)).telegramSvg,threeDots:async()=>(await t.A(73947)).threeDotsSvg,twitch:async()=>(await t.A(28575)).twitchSvg,twitter:async()=>(await t.A(75605)).xSvg,twitterIcon:async()=>(await t.A(23544)).twitterIconSvg,verify:async()=>(await t.A(2428)).verifySvg,verifyFilled:async()=>(await t.A(83339)).verifyFilledSvg,wallet:async()=>(await t.A(88401)).walletSvg,walletConnect:async()=>(await t.A(17326)).walletConnectSvg,walletConnectLightBrown:async()=>(await t.A(17326)).walletConnectLightBrownSvg,walletConnectBrown:async()=>(await t.A(17326)).walletConnectBrownSvg,walletPlaceholder:async()=>(await t.A(65031)).walletPlaceholderSvg,warningCircle:async()=>(await t.A(35031)).warningCircleSvg,x:async()=>(await t.A(75605)).xSvg,info:async()=>(await t.A(177)).infoSvg,exclamationTriangle:async()=>(await t.A(34776)).exclamationTriangleSvg,reown:async()=>(await t.A(20597)).reownSvg};async function A(t){if(y.has(t))return y.get(t);let e=(S[t]??S.copy)();return y.set(t,e),e}let P=class extends e.f{constructor(){super(...arguments),this.size="md",this.name="copy",this.color="fg-300",this.aspectRatio="1 / 1"}render(){return this.style.cssText=`
      --local-color: var(--wui-color-${this.color});
      --local-width: var(--wui-icon-size-${this.size});
      --local-aspect-ratio: ${this.aspectRatio}
    `,i.c`${w(A(this.name),i.c`<div class="fallback"></div>`)}`}};P.styles=[b.e,b.G,x],$([(0,a.f)()],P.prototype,"size",void 0),$([(0,a.f)()],P.prototype,"name",void 0),$([(0,a.f)()],P.prototype,"color",void 0),$([(0,a.f)()],P.prototype,"aspectRatio",void 0),P=$([(0,k.f)("wui-icon")],P),t.s([],29790);var z=e;let C=o(class extends n{constructor(t){if(super(t),t.type!==r.ATTRIBUTE||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){for(let i in this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t))),e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}let a=t.element.classList;for(let t of this.st)t in e||(a.remove(t),this.st.delete(t));for(let t in e){let i=!!e[t];i===this.st.has(t)||this.nt?.has(t)||(i?(a.add(t),this.st.add(t)):(a.remove(t),this.st.delete(t)))}return i.r}});t.s(["f",0,C],36441),t.s([],52283);let _=j.m`
  :host {
    display: inline-flex !important;
  }

  slot {
    width: 100%;
    display: inline-block;
    font-style: normal;
    font-family: var(--wui-font-family);
    font-feature-settings:
      'tnum' on,
      'lnum' on,
      'case' on;
    line-height: 130%;
    font-weight: var(--wui-font-weight-regular);
    overflow: inherit;
    text-overflow: inherit;
    text-align: var(--local-align);
    color: var(--local-color);
  }

  .wui-line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .wui-line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .wui-font-medium-400 {
    font-size: var(--wui-font-size-medium);
    font-weight: var(--wui-font-weight-light);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-medium-600 {
    font-size: var(--wui-font-size-medium);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-title-600 {
    font-size: var(--wui-font-size-title);
    letter-spacing: var(--wui-letter-spacing-title);
  }

  .wui-font-title-6-600 {
    font-size: var(--wui-font-size-title-6);
    letter-spacing: var(--wui-letter-spacing-title-6);
  }

  .wui-font-mini-700 {
    font-size: var(--wui-font-size-mini);
    letter-spacing: var(--wui-letter-spacing-mini);
    text-transform: uppercase;
  }

  .wui-font-large-500,
  .wui-font-large-600,
  .wui-font-large-700 {
    font-size: var(--wui-font-size-large);
    letter-spacing: var(--wui-letter-spacing-large);
  }

  .wui-font-2xl-500,
  .wui-font-2xl-600,
  .wui-font-2xl-700 {
    font-size: var(--wui-font-size-2xl);
    letter-spacing: var(--wui-letter-spacing-2xl);
  }

  .wui-font-paragraph-400,
  .wui-font-paragraph-500,
  .wui-font-paragraph-600,
  .wui-font-paragraph-700 {
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
  }

  .wui-font-small-400,
  .wui-font-small-500,
  .wui-font-small-600 {
    font-size: var(--wui-font-size-small);
    letter-spacing: var(--wui-letter-spacing-small);
  }

  .wui-font-tiny-400,
  .wui-font-tiny-500,
  .wui-font-tiny-600 {
    font-size: var(--wui-font-size-tiny);
    letter-spacing: var(--wui-letter-spacing-tiny);
  }

  .wui-font-micro-700,
  .wui-font-micro-600 {
    font-size: var(--wui-font-size-micro);
    letter-spacing: var(--wui-letter-spacing-micro);
    text-transform: uppercase;
  }

  .wui-font-tiny-400,
  .wui-font-small-400,
  .wui-font-medium-400,
  .wui-font-paragraph-400 {
    font-weight: var(--wui-font-weight-light);
  }

  .wui-font-large-700,
  .wui-font-paragraph-700,
  .wui-font-micro-700,
  .wui-font-mini-700 {
    font-weight: var(--wui-font-weight-bold);
  }

  .wui-font-medium-600,
  .wui-font-medium-title-600,
  .wui-font-title-6-600,
  .wui-font-large-600,
  .wui-font-paragraph-600,
  .wui-font-small-600,
  .wui-font-tiny-600,
  .wui-font-micro-600 {
    font-weight: var(--wui-font-weight-medium);
  }

  :host([disabled]) {
    opacity: 0.4;
  }
`;var T=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let R=class extends z.f{constructor(){super(...arguments),this.variant="paragraph-500",this.color="fg-300",this.align="left",this.lineClamp=void 0}render(){let t={[`wui-font-${this.variant}`]:!0,[`wui-color-${this.color}`]:!0,[`wui-line-clamp-${this.lineClamp}`]:!!this.lineClamp};return this.style.cssText=`
      --local-align: ${this.align};
      --local-color: var(--wui-color-${this.color});
    `,i.c`<slot class=${C(t)}></slot>`}};R.styles=[b.e,_],T([(0,a.f)()],R.prototype,"variant",void 0),T([(0,a.f)()],R.prototype,"color",void 0),T([(0,a.f)()],R.prototype,"align",void 0),T([(0,a.f)()],R.prototype,"lineClamp",void 0),R=T([(0,k.f)("wui-text")],R),t.s([],37984)},65297,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072),s=t.i(91641),r=t.i(2190),o=t.i(40697);let n=o.m`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
  }
`;var l=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let c=class extends e.f{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0}render(){return this.style.cssText=`
      --local-width: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      --local-height: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};
      `,i.c`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};c.styles=[s.e,s.G,n],l([(0,a.f)()],c.prototype,"src",void 0),l([(0,a.f)()],c.prototype,"alt",void 0),l([(0,a.f)()],c.prototype,"size",void 0),c=l([(0,r.f)("wui-image")],c),t.s([],65297)},56626,66726,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072),s=t.i(91641),r=t.i(2190),o=t.i(40697);let n=o.m`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 2s linear infinite;
  }

  circle {
    fill: none;
    stroke: var(--local-color);
    stroke-width: 4px;
    stroke-dasharray: 1, 124;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash 1.5s ease-in-out infinite;
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 124;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 124;
      stroke-dashoffset: -35;
    }

    100% {
      stroke-dashoffset: -125;
    }
  }
`;var l=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let c=class extends e.f{constructor(){super(...arguments),this.color="accent-100",this.size="lg"}render(){return this.style.cssText=`--local-color: ${"inherit"===this.color?"inherit":`var(--wui-color-${this.color})`}`,this.dataset.size=this.size,i.c`<svg viewBox="25 25 50 50">
      <circle r="20" cy="50" cx="50"></circle>
    </svg>`}};c.styles=[s.e,n],l([(0,a.f)()],c.prototype,"color",void 0),l([(0,a.f)()],c.prototype,"size",void 0),c=l([(0,r.f)("wui-loading-spinner")],c),t.s([],56626),t.i(29790),t.s([],66726)},88760,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072);t.i(29790);var s=t.i(91641),r=t.i(2190),o=t.i(40697);let n=o.m`
  :host {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--wui-color-gray-glass-020);
    border-radius: var(--local-border-radius);
    border: var(--local-border);
    box-sizing: content-box;
    width: var(--local-size);
    height: var(--local-size);
    min-height: var(--local-size);
    min-width: var(--local-size);
  }

  @supports (background: color-mix(in srgb, white 50%, black)) {
    :host {
      background-color: color-mix(in srgb, var(--local-bg-value) var(--local-bg-mix), transparent);
    }
  }
`;var l=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let c=class extends e.f{constructor(){super(...arguments),this.size="md",this.backgroundColor="accent-100",this.iconColor="accent-100",this.background="transparent",this.border=!1,this.borderColor="wui-color-bg-125",this.icon="copy"}render(){let t=this.iconSize||this.size,e="lg"===this.size,a="xl"===this.size,s="gray"===this.background,r="opaque"===this.background,o="accent-100"===this.backgroundColor&&r||"success-100"===this.backgroundColor&&r||"error-100"===this.backgroundColor&&r||"inverse-100"===this.backgroundColor&&r,n=`var(--wui-color-${this.backgroundColor})`;return o?n=`var(--wui-icon-box-bg-${this.backgroundColor})`:s&&(n=`var(--wui-color-gray-${this.backgroundColor})`),this.style.cssText=`
       --local-bg-value: ${n};
       --local-bg-mix: ${o||s?"100%":e?"12%":"16%"};
       --local-border-radius: var(--wui-border-radius-${e?"xxs":a?"s":"3xl"});
       --local-size: var(--wui-icon-box-size-${this.size});
       --local-border: ${"wui-color-bg-125"===this.borderColor?"2px":"1px"} solid ${this.border?`var(--${this.borderColor})`:"transparent"}
   `,i.c` <wui-icon color=${this.iconColor} size=${t} name=${this.icon}></wui-icon> `}};c.styles=[s.e,s.j,n],l([(0,a.f)()],c.prototype,"size",void 0),l([(0,a.f)()],c.prototype,"backgroundColor",void 0),l([(0,a.f)()],c.prototype,"iconColor",void 0),l([(0,a.f)()],c.prototype,"iconSize",void 0),l([(0,a.f)()],c.prototype,"background",void 0),l([(0,a.f)({type:Boolean})],c.prototype,"border",void 0),l([(0,a.f)()],c.prototype,"borderColor",void 0),l([(0,a.f)()],c.prototype,"icon",void 0),c=l([(0,r.f)("wui-icon-box")],c),t.s([],88760)},49462,t=>{t.i(95126);var e=t.i(41449),i=t.i(18444);t.i(75353);var a=t.i(72072);t.i(37984);var s=t.i(91641),r=t.i(2190),o=t.i(40697);let n=o.m`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--wui-spacing-m);
    padding: 0 var(--wui-spacing-3xs) !important;
    border-radius: var(--wui-border-radius-5xs);
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host > wui-text {
    transform: translateY(5%);
  }

  :host([data-variant='main']) {
    background-color: var(--wui-color-accent-glass-015);
    color: var(--wui-color-accent-100);
  }

  :host([data-variant='shade']) {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-200);
  }

  :host([data-variant='success']) {
    background-color: var(--wui-icon-box-bg-success-100);
    color: var(--wui-color-success-100);
  }

  :host([data-variant='error']) {
    background-color: var(--wui-icon-box-bg-error-100);
    color: var(--wui-color-error-100);
  }

  :host([data-size='lg']) {
    padding: 11px 5px !important;
  }

  :host([data-size='lg']) > wui-text {
    transform: translateY(2%);
  }
`;var l=function(t,e,i,a){var s,r=arguments.length,o=r<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,i):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,a);else for(var n=t.length-1;n>=0;n--)(s=t[n])&&(o=(r<3?s(o):r>3?s(e,i,o):s(e,i))||o);return r>3&&o&&Object.defineProperty(e,i,o),o};let c=class extends e.f{constructor(){super(...arguments),this.variant="main",this.size="lg"}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;let t="md"===this.size?"mini-700":"micro-700";return i.c`
      <wui-text data-variant=${this.variant} variant=${t} color="inherit">
        <slot></slot>
      </wui-text>
    `}};c.styles=[s.e,n],l([(0,a.f)()],c.prototype,"variant",void 0),l([(0,a.f)()],c.prototype,"size",void 0),c=l([(0,r.f)("wui-tag")],c),t.s([],49462)},64623,t=>{t.s(["f",0,{getSpacingStyles:(t,e)=>Array.isArray(t)?t[e]?`var(--wui-spacing-${t[e]})`:void 0:"string"==typeof t?`var(--wui-spacing-${t})`:void 0,getFormattedDate:t=>new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(t),getHostName(t){try{return new URL(t).hostname}catch(t){return""}},getTruncateString:({string:t,charsStart:e,charsEnd:i,truncate:a})=>t.length<=e+i?t:"end"===a?`${t.substring(0,e)}...`:"start"===a?`...${t.substring(t.length-i)}`:`${t.substring(0,Math.floor(e))}...${t.substring(t.length-Math.floor(i))}`,generateAvatarColors(t){let e=t.toLowerCase().replace(/^0x/iu,"").replace(/[^a-f0-9]/gu,"").substring(0,6).padEnd(6,"0"),i=this.hexToRgb(e),a=getComputedStyle(document.documentElement).getPropertyValue("--w3m-border-radius-master"),s=100-3*Number(a?.replace("px","")),r=`${s}% ${s}% at 65% 40%`,o=[];for(let t=0;t<5;t+=1){let e=this.tintColor(i,.15*t);o.push(`rgb(${e[0]}, ${e[1]}, ${e[2]})`)}return`
    --local-color-1: ${o[0]};
    --local-color-2: ${o[1]};
    --local-color-3: ${o[2]};
    --local-color-4: ${o[3]};
    --local-color-5: ${o[4]};
    --local-radial-circle: ${r}
   `},hexToRgb(t){let e=parseInt(t,16);return[e>>16&255,e>>8&255,255&e]},tintColor(t,e){let[i,a,s]=t;return[Math.round(i+(255-i)*e),Math.round(a+(255-a)*e),Math.round(s+(255-s)*e)]},isNumber:t=>/^[0-9]+$/u.test(t),getColorTheme:t=>t?t:"u">typeof window&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)")?.matches?"dark":"light":"dark",splitBalance(t){let e=t.split(".");return 2===e.length?[e[0],e[1]]:["0","00"]},roundNumber:(t,e,i)=>t.toString().length>=e?Number(t).toFixed(i):t,formatNumberToLocalString:(t,e=2)=>void 0===t?"0.00":"number"==typeof t?t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e}):parseFloat(t).toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e})}])},2190,t=>{t.s(["f",0,function(t){return function(e){return"function"==typeof e?(customElements.get(t)||customElements.define(t,e),e):function(t,e){let{kind:i,elements:a}=e;return{kind:i,elements:a,finisher(e){customElements.get(t)||customElements.define(t,e)}}}(t,e)}}])},75353,72072,1908,t=>{var e=t.i(89795);let i={attribute:!0,type:String,converter:e.s,reflect:!1,hasChanged:e.e};function a(t){return(e,a)=>{let s;return"object"==typeof a?((t=i,e,a)=>{let{kind:s,metadata:r}=a,o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(a.name,t),"accessor"===s){let{name:i}=a;return{set(a){let s=e.get.call(this);e.set.call(this,a),this.requestUpdate(i,s,t,!0,a)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===s){let{name:i}=a;return function(a){let s=this[i];e.call(this,a),this.requestUpdate(i,s,t,!0,a)}}throw Error("Unsupported decorator location: "+s)})(t,e,a):(s=e.hasOwnProperty(a),e.constructor.createProperty(a,t),s?Object.getOwnPropertyDescriptor(e,a):void 0)}}t.s(["f",0,a],72072),t.s(["f",0,function(t){return a({...t,state:!0,attribute:!1})}],1908),t.s([],75353)},83601,18153,t=>{var e=t.i(18444);t.s(["f",0,t=>t??e.i],18153),t.s([],83601)}],63271,t=>{t.v(e=>Promise.all(["static/chunks/36zgqv8eabwyp.js"].map(e=>t.l(e))).then(()=>e(97424)))},24653,t=>{t.v(e=>Promise.all(["static/chunks/3wdwqdkneff4n.js"].map(e=>t.l(e))).then(()=>e(39124)))},43906,t=>{t.v(e=>Promise.all(["static/chunks/13_7nn9eketve.js"].map(e=>t.l(e))).then(()=>e(5039)))},92018,t=>{t.v(e=>Promise.all(["static/chunks/0c53c3com-0ul.js"].map(e=>t.l(e))).then(()=>e(34182)))},1105,t=>{t.v(e=>Promise.all(["static/chunks/2inoojohnecz8.js"].map(e=>t.l(e))).then(()=>e(34424)))},81512,t=>{t.v(e=>Promise.all(["static/chunks/1r0qbg-st4x4h.js"].map(e=>t.l(e))).then(()=>e(70185)))},22760,t=>{t.v(e=>Promise.all(["static/chunks/0syg-2yjlwkgc.js"].map(e=>t.l(e))).then(()=>e(41293)))},73656,t=>{t.v(e=>Promise.all(["static/chunks/0s5fix812cd98.js"].map(e=>t.l(e))).then(()=>e(2101)))},20021,t=>{t.v(e=>Promise.all(["static/chunks/37pkror2mc7ut.js"].map(e=>t.l(e))).then(()=>e(88886)))},35564,t=>{t.v(e=>Promise.all(["static/chunks/0iu4gm4utgjuh.js"].map(e=>t.l(e))).then(()=>e(90487)))},5919,t=>{t.v(e=>Promise.all(["static/chunks/3eza9_kk6snn0.js"].map(e=>t.l(e))).then(()=>e(99588)))},55607,t=>{t.v(e=>Promise.all(["static/chunks/08xd18akutkpm.js"].map(e=>t.l(e))).then(()=>e(37994)))},35380,t=>{t.v(e=>Promise.all(["static/chunks/1g4_1an7n5wam.js"].map(e=>t.l(e))).then(()=>e(29266)))},78015,t=>{t.v(e=>Promise.all(["static/chunks/29nxa6ujtrotz.js"].map(e=>t.l(e))).then(()=>e(7885)))},45359,t=>{t.v(e=>Promise.all(["static/chunks/1jgdrze41swi-.js"].map(e=>t.l(e))).then(()=>e(58646)))},9456,t=>{t.v(e=>Promise.all(["static/chunks/1hqe5a1vpm2yx.js"].map(e=>t.l(e))).then(()=>e(80544)))},17307,t=>{t.v(e=>Promise.all(["static/chunks/3hpdcs16q_b0v.js"].map(e=>t.l(e))).then(()=>e(78798)))},35195,t=>{t.v(e=>Promise.all(["static/chunks/2jf2k8n62hlx8.js"].map(e=>t.l(e))).then(()=>e(43569)))},56002,t=>{t.v(e=>Promise.all(["static/chunks/2n1ciepp4bhi0.js"].map(e=>t.l(e))).then(()=>e(76879)))},79015,t=>{t.v(e=>Promise.all(["static/chunks/1kr3a4f-i9pdh.js"].map(e=>t.l(e))).then(()=>e(19314)))},41373,t=>{t.v(e=>Promise.all(["static/chunks/0tfudownv2oha.js"].map(e=>t.l(e))).then(()=>e(76446)))},39669,t=>{t.v(e=>Promise.all(["static/chunks/149fg6-byj4cm.js"].map(e=>t.l(e))).then(()=>e(19185)))},48761,t=>{t.v(e=>Promise.all(["static/chunks/0dl9wn1brlbwi.js"].map(e=>t.l(e))).then(()=>e(66373)))},46362,t=>{t.v(e=>Promise.all(["static/chunks/3jh5-g3mxxepa.js"].map(e=>t.l(e))).then(()=>e(57482)))},56749,t=>{t.v(e=>Promise.all(["static/chunks/42ld5mhsregj1.js"].map(e=>t.l(e))).then(()=>e(43067)))},9241,t=>{t.v(e=>Promise.all(["static/chunks/09-iepxbalwpu.js"].map(e=>t.l(e))).then(()=>e(82737)))},79745,t=>{t.v(e=>Promise.all(["static/chunks/3cg9midbgc29p.js"].map(e=>t.l(e))).then(()=>e(79031)))},22669,t=>{t.v(e=>Promise.all(["static/chunks/2w-ct4arfaivh.js"].map(e=>t.l(e))).then(()=>e(99788)))},19419,t=>{t.v(e=>Promise.all(["static/chunks/0zbzbf6fib_1o.js"].map(e=>t.l(e))).then(()=>e(654)))},88063,t=>{t.v(e=>Promise.all(["static/chunks/1m4r1e98d1344.js"].map(e=>t.l(e))).then(()=>e(44381)))},34776,t=>{t.v(e=>Promise.all(["static/chunks/20acj1ta1_mzw.js"].map(e=>t.l(e))).then(()=>e(7990)))},87019,t=>{t.v(e=>Promise.all(["static/chunks/1fksjecxadqc9.js"].map(e=>t.l(e))).then(()=>e(59823)))},58756,t=>{t.v(e=>Promise.all(["static/chunks/100mrd3tduh8g.js"].map(e=>t.l(e))).then(()=>e(65591)))},42488,t=>{t.v(e=>Promise.all(["static/chunks/40lq8ir4n96g6.js"].map(e=>t.l(e))).then(()=>e(16327)))},62524,t=>{t.v(e=>Promise.all(["static/chunks/2_4i8lai04wbq.js"].map(e=>t.l(e))).then(()=>e(83484)))},653,t=>{t.v(e=>Promise.all(["static/chunks/2qj1-979j3q2z.js"].map(e=>t.l(e))).then(()=>e(35329)))},64534,t=>{t.v(e=>Promise.all(["static/chunks/2m53ijq6sp0ph.js"].map(e=>t.l(e))).then(()=>e(23838)))},90944,t=>{t.v(e=>Promise.all(["static/chunks/3uqin3ahmpv3s.js"].map(e=>t.l(e))).then(()=>e(67716)))},78502,t=>{t.v(e=>Promise.all(["static/chunks/18sdrtbqyblh_.js"].map(e=>t.l(e))).then(()=>e(98900)))},18706,t=>{t.v(e=>Promise.all(["static/chunks/02zm4dgqea4t3.js"].map(e=>t.l(e))).then(()=>e(60427)))},8998,t=>{t.v(e=>Promise.all(["static/chunks/1r2oowwqs2lil.js"].map(e=>t.l(e))).then(()=>e(61136)))},7191,t=>{t.v(e=>Promise.all(["static/chunks/3gvpkcp_cwhi9.js"].map(e=>t.l(e))).then(()=>e(13891)))},177,t=>{t.v(e=>Promise.all(["static/chunks/1o_3nusqbnjf5.js"].map(e=>t.l(e))).then(()=>e(93517)))},58093,t=>{t.v(e=>Promise.all(["static/chunks/3uy6fvvsfe4iy.js"].map(e=>t.l(e))).then(()=>e(13736)))},43063,t=>{t.v(e=>Promise.all(["static/chunks/20ie6100mpnp1.js"].map(e=>t.l(e))).then(()=>e(36256)))},23500,t=>{t.v(e=>Promise.all(["static/chunks/0n_0bp3bzcrt9.js"].map(e=>t.l(e))).then(()=>e(64674)))},14358,t=>{t.v(e=>Promise.all(["static/chunks/1_j37vy59zaj4.js"].map(e=>t.l(e))).then(()=>e(49036)))},6778,t=>{t.v(e=>Promise.all(["static/chunks/1lj1a2cq0spss.js"].map(e=>t.l(e))).then(()=>e(10609)))},60579,t=>{t.v(e=>Promise.all(["static/chunks/2jiqp40q5dhnz.js"].map(e=>t.l(e))).then(()=>e(7428)))},91205,t=>{t.v(e=>Promise.all(["static/chunks/00dmnt5uhij21.js"].map(e=>t.l(e))).then(()=>e(71450)))},10931,t=>{t.v(e=>Promise.all(["static/chunks/265uxl9_rrsqe.js"].map(e=>t.l(e))).then(()=>e(71597)))},1121,t=>{t.v(e=>Promise.all(["static/chunks/1j5_f3lk32dhv.js"].map(e=>t.l(e))).then(()=>e(39831)))},39256,t=>{t.v(e=>Promise.all(["static/chunks/24j96ccm5pv6_.js"].map(e=>t.l(e))).then(()=>e(38470)))},45974,t=>{t.v(e=>Promise.all(["static/chunks/1d6sq_1if_lxe.js"].map(e=>t.l(e))).then(()=>e(59047)))},13227,t=>{t.v(e=>Promise.all(["static/chunks/0on68g_dzb1qt.js"].map(e=>t.l(e))).then(()=>e(52664)))},20597,t=>{t.v(e=>Promise.all(["static/chunks/2ysc4ancf5gop.js"].map(e=>t.l(e))).then(()=>e(5219)))},28297,t=>{t.v(e=>Promise.all(["static/chunks/1c-l2ae1a5cnq.js"].map(e=>t.l(e))).then(()=>e(18065)))},77579,t=>{t.v(e=>Promise.all(["static/chunks/1b-j_-u7ysb8d.js"].map(e=>t.l(e))).then(()=>e(56502)))},56527,t=>{t.v(e=>Promise.all(["static/chunks/1eys4sms0jjgy.js"].map(e=>t.l(e))).then(()=>e(87911)))},59035,t=>{t.v(e=>Promise.all(["static/chunks/1glyglgfyu659.js"].map(e=>t.l(e))).then(()=>e(33106)))},79333,t=>{t.v(e=>Promise.all(["static/chunks/0-hp2x08km237.js"].map(e=>t.l(e))).then(()=>e(47381)))},47333,t=>{t.v(e=>Promise.all(["static/chunks/2t7prkjd2831-.js"].map(e=>t.l(e))).then(()=>e(2185)))},87583,t=>{t.v(e=>Promise.all(["static/chunks/0snb6kxc1411k.js"].map(e=>t.l(e))).then(()=>e(50489)))},95609,t=>{t.v(e=>Promise.all(["static/chunks/1_fau0wt8jzu9.js"].map(e=>t.l(e))).then(()=>e(35369)))},73947,t=>{t.v(e=>Promise.all(["static/chunks/3zcj04473qw04.js"].map(e=>t.l(e))).then(()=>e(68405)))},28575,t=>{t.v(e=>Promise.all(["static/chunks/1hu-uxvjlq8ok.js"].map(e=>t.l(e))).then(()=>e(99811)))},23544,t=>{t.v(e=>Promise.all(["static/chunks/2d0pgpqtqjot0.js"].map(e=>t.l(e))).then(()=>e(89115)))},83339,t=>{t.v(e=>Promise.all(["static/chunks/3xjx1yn7dc0q4.js"].map(e=>t.l(e))).then(()=>e(77373)))},2428,t=>{t.v(e=>Promise.all(["static/chunks/112qsr4m_mqjv.js"].map(e=>t.l(e))).then(()=>e(40992)))},65031,t=>{t.v(e=>Promise.all(["static/chunks/1l63te5pl2j09.js"].map(e=>t.l(e))).then(()=>e(11370)))},88401,t=>{t.v(e=>Promise.all(["static/chunks/3-lfdi1090-xb.js"].map(e=>t.l(e))).then(()=>e(52630)))},17326,t=>{t.v(e=>Promise.all(["static/chunks/1_x7sptyhxdjn.js"].map(e=>t.l(e))).then(()=>e(84003)))},35031,t=>{t.v(e=>Promise.all(["static/chunks/1zeery5_hp_xn.js"].map(e=>t.l(e))).then(()=>e(59371)))},75605,t=>{t.v(e=>Promise.all(["static/chunks/13pv-g5mcd2qv.js"].map(e=>t.l(e))).then(()=>e(56540)))}]);