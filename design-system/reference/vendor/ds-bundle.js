/* @ds-bundle: {"format":4,"namespace":"MatheusRondonDesignSystem_eb69bf","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"Icon","sourcePath":"components/actions/Icon.jsx"},{"name":"Tag","sourcePath":"components/actions/Tag.jsx"},{"name":"DisplayHeading","sourcePath":"components/brand/DisplayHeading.jsx"},{"name":"GlowBackground","sourcePath":"components/brand/GlowBackground.jsx"},{"name":"SelectionFrame","sourcePath":"components/brand/SelectionFrame.jsx"},{"name":"Sticker","sourcePath":"components/brand/Sticker.jsx"},{"name":"Card","sourcePath":"components/surfaces/Card.jsx"},{"name":"FolderTab","sourcePath":"components/surfaces/FolderTab.jsx"},{"name":"InfoList","sourcePath":"components/surfaces/InfoList.jsx"},{"name":"ProfileCard","sourcePath":"components/surfaces/ProfileCard.jsx"},{"name":"ProjectCard","sourcePath":"components/surfaces/ProjectCard.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"0cb3d20ffbbf","components/actions/Icon.jsx":"d2f56038e989","components/actions/Tag.jsx":"0deed990a0b4","components/brand/DisplayHeading.jsx":"5f412eae2639","components/brand/GlowBackground.jsx":"4e727e6fed0d","components/brand/SelectionFrame.jsx":"f2bfda27e21a","components/brand/Sticker.jsx":"fb7564f0d35c","components/surfaces/Card.jsx":"1f50a85c85e0","components/surfaces/FolderTab.jsx":"bce2f0bd1792","components/surfaces/InfoList.jsx":"375e9d447078","components/surfaces/ProfileCard.jsx":"1cb9f35c9ffc","components/surfaces/ProjectCard.jsx":"954488292613","ui_kits/website/Sections.jsx":"436e22f7b576","ui_kits/website/Shell.jsx":"7ede1addd195","ui_kits/website/Work.jsx":"5c19ca0856dd","ui_kits/website/data.js":"a306f30223e1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MatheusRondonDesignSystem_eb69bf = window.MatheusRondonDesignSystem_eb69bf || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
const SIZES = {
  sm: {
    padding: '10px 22px',
    fontSize: 16
  },
  md: {
    padding: '14px 34px',
    fontSize: 22
  },
  lg: {
    padding: '18px 44px',
    fontSize: 26
  }
};
const VARIANTS = {
  pill: {
    background: 'var(--sand-300)',
    color: 'var(--text-on-pill)'
  },
  accent: {
    background: 'var(--cobalt-500)',
    color: 'var(--cream-100)'
  },
  dark: {
    background: 'var(--surface-card-raised)',
    color: 'var(--cream-100)',
    boxShadow: 'inset 0 0 0 1px var(--border-subtle)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--cream-100)',
    boxShadow: 'inset 0 0 0 1px rgba(242,235,221,.28)'
  }
};
function Button({
  variant = 'pill',
  size = 'md',
  icon,
  iconRight,
  disabled,
  href,
  onClick,
  children,
  style
}) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  return React.createElement(Tag, {
    href,
    onClick: disabled ? undefined : onClick,
    disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => {
      setH(false);
      setP(false);
    },
    onMouseDown: () => setP(true),
    onMouseUp: () => setP(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 450,
      letterSpacing: '-.01em',
      lineHeight: 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      textDecoration: 'none',
      whiteSpace: 'nowrap',
      transition: 'transform var(--dur-fast) var(--ease-out),filter var(--dur-fast),box-shadow var(--dur-base)',
      transform: p ? 'scale(.97)' : h && !disabled ? 'translateY(-2px)' : 'none',
      filter: h && !disabled ? 'brightness(1.06)' : 'none',
      opacity: disabled ? .4 : 1,
      ...SIZES[size],
      ...VARIANTS[variant],
      ...(h && !disabled && variant !== 'ghost' ? {
        boxShadow: 'var(--shadow-pill)'
      } : {}),
      ...style
    }
  }, icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/Icon.jsx
try { (() => {
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  style
}) {
  const url = 'https://unpkg.com/lucide-static@0.460.0/icons/' + name + '.svg';
  return /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMask: 'url(' + url + ') center/contain no-repeat',
      mask: 'url(' + url + ') center/contain no-repeat',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Tag.jsx
try { (() => {
const V = {
  cobalt: {
    background: 'var(--cobalt-500)',
    color: 'var(--cream-100)'
  },
  sand: {
    background: 'var(--sand-300)',
    color: 'var(--text-on-pill)'
  },
  glass: {
    background: 'var(--surface-glass)',
    color: 'var(--cream-100)',
    boxShadow: 'inset 0 0 0 1px var(--border-glass)',
    backdropFilter: 'blur(var(--blur-glass))'
  },
  outline: {
    background: 'transparent',
    color: 'var(--text-body)',
    boxShadow: 'inset 0 0 0 1px rgba(242,235,221,.22)'
  },
  code: {
    background: 'rgba(16,48,154,.18)',
    color: 'var(--cobalt-300)',
    fontFamily: 'var(--font-mono)',
    boxShadow: 'inset 0 0 0 1px rgba(74,91,224,.35)'
  }
};
function Tag({
  variant = 'sand',
  size = 'md',
  children,
  style
}) {
  const s = size === 'sm' ? {
    padding: '6px 14px',
    fontSize: 13
  } : size === 'lg' ? {
    padding: '16px 30px',
    fontSize: 28
  } : {
    padding: '9px 20px',
    fontSize: 17
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      lineHeight: 1,
      letterSpacing: '-.01em',
      whiteSpace: 'nowrap',
      ...s,
      ...V[variant],
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Tag.jsx", error: String((e && e.message) || e) }); }

// components/brand/DisplayHeading.jsx
try { (() => {
function DisplayHeading({
  kicker,
  children,
  size = 'hero',
  align = 'center',
  sticker,
  style
}) {
  const fs = size === 'hero' ? 'var(--fs-hero)' : size === 'display' ? 'var(--fs-display)' : 'var(--fs-h1)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, kicker && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'clamp(20px,2.4vw,44px)',
      color: 'var(--cream-100)',
      letterSpacing: '-.025em',
      marginBottom: '.2em'
    }
  }, kicker), /*#__PURE__*/React.createElement("h1", {
    className: "mr-display-grad",
    style: {
      margin: 0,
      fontWeight: 600,
      fontSize: fs,
      lineHeight: .95,
      letterSpacing: 'var(--ls-display)',
      paddingBottom: '.08em'
    }
  }, children), sticker && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      bottom: '-.4em',
      transform: 'translateX(-50%)'
    }
  }, sticker));
}
Object.assign(__ds_scope, { DisplayHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/DisplayHeading.jsx", error: String((e && e.message) || e) }); }

// components/brand/GlowBackground.jsx
try { (() => {
const PRESETS = {
  dusk: 'radial-gradient(ellipse 40% 65% at 30% 45%,rgba(38,53,95,.95),transparent 70%),radial-gradient(ellipse 28% 75% at 72% 25%,rgba(110,116,136,.75),transparent 70%),radial-gradient(ellipse 35% 35% at 40% 100%,rgba(120,120,130,.55),transparent 70%)',
  corner: 'radial-gradient(ellipse 40% 55% at 0% 100%,rgba(58,74,122,.8),transparent 70%),radial-gradient(ellipse 30% 40% at 5% 10%,rgba(38,53,95,.6),transparent 70%)',
  side: 'radial-gradient(ellipse 35% 60% at 15% 45%,rgba(140,140,150,.6),transparent 70%),radial-gradient(ellipse 30% 70% at 45% 90%,rgba(38,53,95,.8),transparent 70%)'
};
function GlowBackground({
  preset = 'dusk',
  light,
  grain = true,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      isolation: 'isolate',
      overflow: 'hidden',
      background: light ? 'var(--grad-light-page)' : PRESETS[preset] + ',var(--ink-800)',
      ...style
    }
  }, grain && /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    className: "mr-grain",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      height: '100%'
    }
  }, children));
}
Object.assign(__ds_scope, { GlowBackground });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/GlowBackground.jsx", error: String((e && e.message) || e) }); }

// components/brand/SelectionFrame.jsx
try { (() => {
function SelectionFrame({
  label,
  labelVariant = 'cobalt',
  title,
  tone = 'dark',
  style
}) {
  const lab = labelVariant === 'cobalt' ? {
    background: 'var(--cobalt-500)',
    color: 'var(--cream-100)'
  } : {
    background: 'var(--sand-300)',
    color: 'var(--text-on-pill)'
  };
  const box = tone === 'light' ? {
    background: 'var(--grad-tab-light)',
    color: 'var(--sand-200)'
  } : {
    background: 'var(--grad-card-dark)',
    color: 'var(--cream-100)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-block',
      padding: 20,
      border: '1px dashed var(--selection)',
      borderRadius: 'var(--radius-lg)',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '.28em 1.4em .32em 1.6em',
      borderRadius: 'var(--radius-lg)',
      fontWeight: 500,
      fontSize: 'clamp(48px,5.5vw,92px)',
      letterSpacing: '-.025em',
      lineHeight: 1.1,
      ...box
    }
  }, title), label && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -110,
      top: '50%',
      transform: 'translateY(-62%)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '18px 28px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 'clamp(18px,1.7vw,30px)',
      letterSpacing: '-.01em',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...lab
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: -22,
      bottom: -26,
      width: 36,
      height: 36,
      background: '#111',
      WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/mouse-pointer-2.svg) center/contain no-repeat',
      mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/mouse-pointer-2.svg) center/contain no-repeat',
      filter: 'drop-shadow(0 0 1px #fff)'
    }
  })));
}
Object.assign(__ds_scope, { SelectionFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SelectionFrame.jsx", error: String((e && e.message) || e) }); }

// components/brand/Sticker.jsx
try { (() => {
function Sticker({
  children,
  rotate = -6,
  cursor = true,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-block',
      transform: 'rotate(' + rotate + 'deg)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '.35em .9em',
      borderRadius: 'var(--radius-md)',
      background: 'linear-gradient(135deg,rgba(90,94,110,.72),rgba(50,54,68,.72))',
      backdropFilter: 'blur(var(--blur-glass))',
      WebkitBackdropFilter: 'blur(var(--blur-glass))',
      boxShadow: 'inset 0 0 0 1px var(--border-glass),var(--shadow-float)',
      color: 'var(--cream-100)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 'clamp(22px,3vw,52px)',
      letterSpacing: '-.01em',
      lineHeight: 1,
      whiteSpace: 'nowrap'
    }
  }, children), cursor && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: '-.6em',
      bottom: '-.55em',
      width: '1.1em',
      height: '1.1em',
      fontSize: 'clamp(22px,3vw,52px)',
      background: '#111',
      WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/mouse-pointer-2.svg) center/contain no-repeat',
      mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/mouse-pointer-2.svg) center/contain no-repeat',
      transform: 'rotate(' + -rotate + 'deg)',
      filter: 'drop-shadow(0 0 1px #fff)'
    }
  }));
}
Object.assign(__ds_scope, { Sticker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Sticker.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Card.jsx
try { (() => {
function Card({
  tone = 'dark',
  padding = 56,
  radius = 'var(--radius-md)',
  children,
  style
}) {
  const t = tone === 'light' ? {
    background: 'var(--surface-card-light)',
    color: 'var(--text-on-light)'
  } : tone === 'glass' ? {
    background: 'var(--surface-glass)',
    color: 'var(--text-body)',
    backdropFilter: 'blur(var(--blur-glass))',
    boxShadow: 'inset 0 0 0 1px var(--border-glass)'
  } : {
    background: 'var(--grad-card-dark)',
    color: 'var(--text-body)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: radius,
      padding,
      boxSizing: 'border-box',
      fontFamily: 'var(--font-sans)',
      ...t,
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Card.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/FolderTab.jsx
try { (() => {
function FolderTab({
  tone = 'light',
  children,
  icon,
  style
}) {
  const light = tone === 'light';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-flex',
      alignSelf: 'flex-start',
      width: 'fit-content',
      alignItems: 'center',
      gap: 10,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: 'calc(100% - 0px)',
      maxWidth: '100%',
      transform: 'translateX(16px)',
      borderRadius: 'var(--radius-sm)',
      background: light ? 'var(--sand-500)' : 'var(--ink-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      padding: '16px 26px',
      borderRadius: 'var(--radius-sm)',
      background: light ? 'var(--sand-300)' : 'var(--ink-600)',
      color: light ? 'var(--text-on-pill)' : 'var(--cream-100)',
      fontFamily: 'var(--font-sans)',
      fontSize: 20,
      lineHeight: 1,
      letterSpacing: '-.01em'
    }
  }, children), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      marginLeft: -6,
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: light ? 'var(--sand-200)' : 'var(--ink-600)',
      boxShadow: 'var(--shadow-pill)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--heart-500)'
    }
  }, icon));
}
Object.assign(__ds_scope, { FolderTab });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/FolderTab.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/InfoList.jsx
try { (() => {
function InfoList({
  items = [],
  tone = 'light',
  dots,
  style
}) {
  const fg = tone === 'light' ? 'var(--text-on-light)' : 'var(--cream-100)';
  const mu = tone === 'light' ? 'var(--text-on-light-muted)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'auto 1fr',
      columnGap: 36,
      rowGap: 22,
      alignItems: 'baseline',
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontSize: 24,
      fontWeight: 500,
      letterSpacing: '-.015em',
      color: fg
    }
  }, it.icon, it.label, it.level != null && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 4
    }
  }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("i", {
    key: n,
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: n <= it.level ? 'var(--cobalt-500)' : 'rgba(0,0,0,.12)'
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: mu
    }
  }, it.meta))));
}
Object.assign(__ds_scope, { InfoList });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/InfoList.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ProfileCard.jsx
try { (() => {
function ProfileCard({
  name,
  role,
  photo,
  contacts = [],
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 420,
      fontFamily: 'var(--font-sans)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -56,
      left: 90,
      right: -80,
      height: 480,
      borderRadius: 'var(--radius-xl)',
      background: 'var(--ink-400)',
      transform: 'rotate(4deg)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      background: 'var(--sand-300)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '1/1.08',
      borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
      background: photo ? 'center/cover url(' + photo + ')' : 'var(--ink-600)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--text-muted)',
      fontSize: 13
    }
  }, !photo && 'foto'), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '22px 48px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      color: 'var(--text-on-light)',
      letterSpacing: '-.01em'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-on-light-muted)'
    }
  }, role)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, contacts.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      fontSize: 17,
      color: 'var(--text-on-light)'
    }
  }, c.icon, c.label))))));
}
Object.assign(__ds_scope, { ProfileCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ProfileCard.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ProjectCard.jsx
try { (() => {
function ProjectCard({
  title,
  description,
  image,
  tags = [],
  tilt = 0,
  onClick,
  cta,
  style
}) {
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      cursor: onClick ? 'pointer' : 'default',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      background: 'var(--surface-card)',
      fontFamily: 'var(--font-sans)',
      transform: 'rotate(' + (h ? 0 : tilt) + 'deg) translateY(' + (h ? -6 : 0) + 'px)',
      transition: 'transform var(--dur-base) var(--ease-out),box-shadow var(--dur-base)',
      boxShadow: h ? 'var(--shadow-float)' : 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/3',
      background: image ? 'center/cover url(' + image + ')' : 'linear-gradient(135deg,var(--navy-600),var(--ink-600))',
      display: 'grid',
      placeItems: 'center',
      color: 'rgba(242,235,221,.5)',
      fontSize: 13,
      fontFamily: 'var(--font-mono)'
    }
  }, !image && 'screenshot do site'), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 28px 28px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 26,
      fontWeight: 500,
      letterSpacing: '-.02em',
      color: 'var(--cream-100)'
    }
  }, title), cta), description && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16,
      lineHeight: 1.5,
      color: 'var(--text-muted)',
      textWrap: 'pretty'
    }
  }, description), tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, tags)));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
function Hero() {
  const {
    GlowBackground,
    DisplayHeading,
    Sticker
  } = window.MatheusRondonDesignSystem_eb69bf;
  return /*#__PURE__*/React.createElement(GlowBackground, {
    preset: "dusk",
    style: {
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "home",
    "data-screen-label": "Home",
    style: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      padding: '120px var(--page-gutter)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(DisplayHeading, {
    kicker: "Bem-vindo ao meu",
    sticker: /*#__PURE__*/React.createElement(Sticker, {
      rotate: -7
    }, "2026")
  }, "Portf\xF3lio"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 'var(--page-gutter)',
      bottom: 48,
      fontSize: 22,
      color: 'var(--cream-100)'
    }
  }, "Matheus Rondon")));
}
function About() {
  const {
    GlowBackground,
    ProfileCard,
    Icon
  } = window.MatheusRondonDesignSystem_eb69bf;
  const p = {
    margin: 0,
    fontSize: 'clamp(18px,1.5vw,26px)',
    lineHeight: 1.65,
    color: 'var(--text-body)',
    textWrap: 'pretty'
  };
  return /*#__PURE__*/React.createElement(GlowBackground, {
    preset: "corner"
  }, /*#__PURE__*/React.createElement("section", {
    id: "sobre",
    "data-screen-label": "Sobre",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))',
      gap: 'clamp(48px,8vw,140px)',
      alignItems: 'center',
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '160px var(--page-gutter) 140px',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(ProfileCard, {
    name: "Matheus Rondon",
    role: "Web Developer",
    contacts: [{
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "instagram",
        size: 18
      }),
      label: '@matheusrondon'
    }, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "github",
        size: 18
      }),
      label: 'github.com/matheusrondon'
    }, {
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "mail",
        size: 18
      }),
      label: 'contato@matheusrondon.dev'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("h2", {
    className: "mr-display-grad",
    style: {
      margin: 0,
      fontWeight: 600,
      fontSize: 'clamp(72px,9vw,160px)',
      lineHeight: .95,
      letterSpacing: '-.04em'
    }
  }, "Opa!"), /*#__PURE__*/React.createElement("p", {
    style: p
  }, "Prazer, meu nome \xE9 Matheus Rondon. Sou desenvolvedor web e crio sites sob medida para marcas que querem ser levadas a s\xE9rio."), /*#__PURE__*/React.createElement("p", {
    style: p
  }, "Trabalho do layout ao deploy: design de interface, front-end e performance, \xE1reas que me permitem unir estrat\xE9gia, est\xE9tica e c\xF3digo limpo em cada projeto."), /*#__PURE__*/React.createElement("p", {
    style: p
  }, "Al\xE9m disso, construo e-commerces e landing pages de convers\xE3o, e venho me aprofundando cada vez mais em motion e intera\xE7\xF5es, ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600,
      color: 'var(--cream-100)'
    }
  }, "o detalhe que separa um site bom de um site memor\xE1vel.")))), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      height: 28,
      borderTop: '1px solid rgba(255,255,255,.35)',
      borderBottom: '1px solid rgba(255,255,255,.35)',
      margin: '0 0 0',
      background: 'repeating-linear-gradient(180deg,transparent 0 6px,rgba(255,255,255,.18) 6px 7px)'
    }
  }));
}
function Stack() {
  const {
    GlowBackground,
    FolderTab,
    Card,
    InfoList,
    Icon,
    ProjectCard
  } = window.MatheusRondonDesignSystem_eb69bf;
  const block = (label, items, icon) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 44
    }
  }, /*#__PURE__*/React.createElement(FolderTab, {
    icon: icon
  }, label), /*#__PURE__*/React.createElement(Card, {
    tone: "light",
    padding: "44px 52px",
    style: {
      borderRadius: 36
    }
  }, items));
  const tools = [['Next.js', 'Avançado'], ['React', 'Avançado'], ['Figma', 'Intermediário']];
  return /*#__PURE__*/React.createElement(GlowBackground, {
    light: true,
    grain: false
  }, /*#__PURE__*/React.createElement("section", {
    id: "stack",
    "data-screen-label": "Stack",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,560px),1fr))',
      gap: 64,
      alignItems: 'center',
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '140px var(--page-gutter)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: '64px 56px',
      alignItems: 'start'
    }
  }, block('Experiência', /*#__PURE__*/React.createElement(InfoList, {
    items: [{
      label: 'Studio Norte',
      meta: '2022'
    }, {
      label: 'Agência Pixel',
      meta: '2023 (Freelance)'
    }, {
      label: 'Lume Digital',
      meta: '2024–2025'
    }, {
      label: 'Freelance',
      meta: '2025–'
    }]
  })), block('Stack', /*#__PURE__*/React.createElement(InfoList, {
    items: tools.map(([l, m]) => ({
      label: l,
      meta: m,
      icon: /*#__PURE__*/React.createElement("span", {
        style: {
          width: 44,
          height: 44,
          borderRadius: 10,
          background: 'var(--ink-800)',
          color: 'var(--cream-100)',
          display: 'grid',
          placeItems: 'center',
          font: '500 14px var(--font-mono)'
        }
      }, l.slice(0, 2))
    }))
  })), block('Especialidades', /*#__PURE__*/React.createElement(InfoList, {
    items: [{
      label: 'Front-end',
      level: 5
    }, {
      label: 'Landing Pages'
    }, {
      label: 'E-commerce'
    }, {
      label: 'Performance / SEO'
    }, {
      label: 'UX/UI'
    }],
    style: {
      rowGap: 18
    }
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "heart",
    size: 16
  })), block('Formação', /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 500,
      color: 'var(--text-on-light)',
      lineHeight: 1.4
    }
  }, "Ci\xEAncia da Computa\xE7\xE3o ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 400
    }
  }, "\u2014 Cursando")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: 620
    }
  }, window.MR_PROJECTS.slice(0, 3).map((p, i) => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.id,
    title: p.name,
    tilt: [-8, 10, -14][i],
    style: {
      position: 'absolute',
      width: '58%',
      left: ['22%', '40%', '6%'][i],
      top: [0, 120, 300][i],
      boxShadow: 'var(--shadow-card)'
    }
  })))));
}
Object.assign(window, {
  Hero,
  About,
  Stack
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shell.jsx
try { (() => {
const MRS = window.MatheusRondonDesignSystem_eb69bf;
function SiteNav({
  onNav,
  active
}) {
  const links = [['sobre', 'Sobre'], ['stack', 'Stack'], ['projetos', 'Projetos'], ['contato', 'Contato']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 24,
      padding: '22px var(--page-gutter)',
      fontFamily: 'var(--font-sans)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => onNav('home'),
    style: {
      pointerEvents: 'auto',
      cursor: 'pointer',
      fontSize: 20,
      color: 'var(--cream-100)',
      textDecoration: 'none',
      letterSpacing: '-.01em',
      padding: '10px 18px',
      borderRadius: 999,
      background: 'rgba(40,42,52,.55)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)'
    }
  }, "Web Developer"), /*#__PURE__*/React.createElement("nav", {
    style: {
      pointerEvents: 'auto',
      display: 'flex',
      gap: 4,
      padding: 5,
      borderRadius: 999,
      background: 'rgba(40,42,52,.55)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.08)'
    }
  }, links.map(([id, l]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    onClick: () => onNav(id),
    style: {
      border: 'none',
      cursor: 'pointer',
      padding: '10px 18px',
      borderRadius: 999,
      fontFamily: 'inherit',
      fontSize: 15,
      background: active === id ? 'var(--sand-300)' : 'transparent',
      color: active === id ? 'var(--text-on-pill)' : 'var(--cream-100)',
      transition: 'background var(--dur-fast)'
    }
  }, l))));
}
function Closing() {
  const {
    GlowBackground,
    DisplayHeading,
    Sticker,
    Button,
    Icon
  } = MRS;
  return /*#__PURE__*/React.createElement(GlowBackground, {
    preset: "side",
    style: {
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("section", {
    id: "contato",
    "data-screen-label": "Contato",
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 56,
      padding: '120px var(--page-gutter)',
      position: 'relative',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: '-.2em',
      transform: 'translateX(-50%)',
      zIndex: 3
    }
  }, /*#__PURE__*/React.createElement(Sticker, {
    rotate: 3,
    cursor: false,
    style: {}
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      fontSize: 'clamp(18px,2vw,34px)'
    }
  }, "Se acompanhou at\xE9 aqui"))), /*#__PURE__*/React.createElement(DisplayHeading, {
    size: "hero"
  }, "Obrigado!")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: 560,
      textAlign: 'center',
      fontSize: 20,
      lineHeight: 1.5,
      color: 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, "Tem um projeto em mente? Me conta o que voc\xEA precisa e eu respondo em at\xE9 24 horas."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    href: "mailto:contato@matheusrondon.dev",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-up-right",
      size: 20
    })
  }, "Iniciar projeto"), /*#__PURE__*/React.createElement(Button, {
    variant: "pill",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "message-circle",
      size: 20
    })
  }, "WhatsApp"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "github",
      size: 20
    })
  }, "GitHub")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 'var(--page-gutter)',
      bottom: 48,
      fontSize: 22,
      color: 'var(--cream-100)'
    }
  }, "Matheus Rondon")));
}
Object.assign(window, {
  SiteNav,
  Closing
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Work.jsx
try { (() => {
function ProjectsDivider({
  label = 'Sites',
  light = true
}) {
  const {
    GlowBackground,
    SelectionFrame
  } = window.MatheusRondonDesignSystem_eb69bf;
  return /*#__PURE__*/React.createElement(GlowBackground, {
    light: light,
    preset: "corner",
    grain: !light
  }, /*#__PURE__*/React.createElement("section", {
    id: "projetos",
    "data-screen-label": "Projetos",
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '110px var(--page-gutter) 110px calc(var(--page-gutter) + 110px)'
    }
  }, /*#__PURE__*/React.createElement(SelectionFrame, {
    title: "Projetos",
    label: label,
    labelVariant: light ? 'cobalt' : 'sand',
    tone: light ? 'light' : 'dark'
  })));
}
function ProjectsGrid({
  onOpen
}) {
  const {
    GlowBackground,
    Card,
    Button,
    Tag
  } = window.MatheusRondonDesignSystem_eb69bf;
  const [filter, setFilter] = React.useState(null);
  const list = window.MR_PROJECTS.filter(p => !filter || p.id === filter);
  return /*#__PURE__*/React.createElement(GlowBackground, {
    preset: "corner"
  }, /*#__PURE__*/React.createElement("section", {
    "data-screen-label": "Direcionamento",
    style: {
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '100px var(--page-gutter) 140px',
      display: 'flex',
      flexDirection: 'column',
      gap: 52,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 22px',
      borderRadius: 12,
      background: 'var(--ink-600)',
      fontSize: 22,
      color: 'var(--cream-100)',
      letterSpacing: '-.01em'
    }
  }, "Direcionamento ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 700
    }
  }, "de Projetos")), window.MR_PROJECTS.map(p => /*#__PURE__*/React.createElement(Button, {
    key: p.id,
    variant: filter === p.id ? 'accent' : 'pill',
    onClick: () => setFilter(filter === p.id ? null : p.id),
    style: {
      minWidth: 150,
      justifyContent: 'center'
    }
  }, p.name.split(' ')[0]))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,520px),1fr))',
      gap: 30
    }
  }, list.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.id,
    padding: "60px 24px 24px 62px",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, p.stack.map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s,
    variant: "code",
    size: "sm"
  }, s))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      paddingRight: 40,
      fontSize: 20,
      lineHeight: 1.55,
      color: 'var(--text-body)',
      textWrap: 'pretty'
    }
  }, p.text, " ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600,
      color: 'var(--cream-100)'
    }
  }, p.bold)), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => onOpen(p.id),
    style: {
      minWidth: 175,
      justifyContent: 'center'
    }
  }, p.name.split(' ')[0])))))));
}
function CaseView({
  id,
  onBack
}) {
  const {
    GlowBackground,
    Button,
    Tag,
    Icon,
    DisplayHeading
  } = window.MatheusRondonDesignSystem_eb69bf;
  const p = window.MR_PROJECTS.find(x => x.id === id);
  const ph = (label, extra) => /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 20,
      background: 'linear-gradient(135deg,var(--navy-600),var(--ink-600))',
      display: 'grid',
      placeItems: 'center',
      color: 'rgba(242,235,221,.55)',
      font: '13px var(--font-mono)',
      minHeight: 200,
      ...extra
    }
  }, label);
  return /*#__PURE__*/React.createElement(GlowBackground, {
    preset: "corner",
    style: {
      minHeight: '100vh'
    }
  }, /*#__PURE__*/React.createElement("section", {
    "data-screen-label": 'Case ' + p.name,
    style: {
      maxWidth: 'var(--content-max)',
      margin: '0 auto',
      padding: '130px var(--page-gutter) 120px',
      display: 'flex',
      flexDirection: 'column',
      gap: 40,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "sm",
    onClick: onBack,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 16
    }),
    style: {
      alignSelf: 'flex-start'
    }
  }, "Projetos"), /*#__PURE__*/React.createElement(DisplayHeading, {
    size: "display",
    align: "left"
  }, p.name)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    variant: "cobalt"
  }, p.type), /*#__PURE__*/React.createElement(Tag, {
    variant: "glass"
  }, p.year), p.stack.map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s,
    variant: "code",
    size: "sm"
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.7fr 1fr 1.8fr',
      gridTemplateRows: 'auto auto',
      gap: 30
    }
  }, ph('screenshot · home desktop', {
    gridRow: 'span 1',
    aspectRatio: '1/1'
  }), ph('screenshot · mobile', {}), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: '1fr 1fr',
      gap: 30
    }
  }, ph('detalhe de componente', {}), ph('animação / interação', {})), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      borderRadius: 20,
      border: '1px solid rgba(255,255,255,.4)',
      overflow: 'hidden',
      minHeight: 220,
      background: 'var(--ink-800)'
    }
  }, p.palette.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: c,
    style: {
      position: 'absolute',
      left: 8 + i * 30 + '%',
      top: 30 - i * 8 + '%',
      width: '60%',
      height: '120%',
      borderRadius: 24,
      background: c,
      transform: 'rotate(' + [-8, -6, -10][i] + 'deg)',
      padding: '22px 24px',
      boxSizing: 'border-box',
      font: '500 16px var(--font-mono)',
      color: i === 0 ? '#333' : 'rgba(255,255,255,.85)'
    }
  }, c))), ph('screenshot · checkout', {}), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 20,
      background: 'var(--ink-700)',
      padding: '36px 40px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      justifyContent: 'center'
    }
  }, [['Lighthouse', '98'], ['LCP', '0.9s'], ['Prazo', '6 semanas']].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      borderBottom: '1px solid var(--border-subtle)',
      paddingBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      color: 'var(--text-muted)'
    }
  }, k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 32,
      fontWeight: 500,
      color: 'var(--cream-100)',
      letterSpacing: '-.02em'
    }
  }, v))))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'center',
      padding: '12px 120px',
      borderRadius: 999,
      background: 'rgba(255,255,255,.08)',
      fontSize: 16,
      color: 'var(--text-body)'
    }
  }, "Desenvolvimento de ", /*#__PURE__*/React.createElement("b", {
    style: {
      fontStyle: 'italic',
      fontWeight: 600
    }
  }, "Site e Interface"))));
}
Object.assign(window, {
  ProjectsDivider,
  ProjectsGrid,
  CaseView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Work.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
window.MR_PROJECTS = [{
  id: 'atlas',
  name: 'Atlas Studio',
  type: 'Site institucional',
  stack: ['Next.js', 'Sanity', 'Vercel'],
  year: '2025',
  palette: ['#F2EBDD', '#1B2647', '#B5A79C'],
  text: 'O Atlas Studio é um escritório de interiores que precisava de um site à altura do próprio portfólio. Desenvolvi do zero o layout, o CMS e as animações de entrada.',
  bold: 'Resultado: carregamento abaixo de 1s e 3× mais pedidos de orçamento pelo site.'
}, {
  id: 'verde',
  name: 'Verde Café',
  type: 'E-commerce',
  stack: ['Shopify', 'Liquid', 'Klaviyo'],
  year: '2025',
  palette: ['#EFE6D2', '#2F4A35', '#C98B4A'],
  text: 'A Verde Café vende cafés especiais por assinatura. O desafio foi transformar uma loja genérica em uma experiência com cara de marca, sem perder a velocidade no checkout.',
  bold: 'Tema sob medida, assinatura recorrente e páginas de produto que contam a origem de cada grão.'
}, {
  id: 'norte',
  name: 'Norte Arquitetura',
  type: 'Landing page',
  stack: ['Astro', 'GSAP', 'Netlify'],
  year: '2024',
  palette: ['#F0ECEB', '#08315F', '#B8A07C'],
  text: 'Landing page para o lançamento de um empreendimento residencial. Grid rigoroso, tipografia grande e scroll guiado para apresentar plantas e acabamentos.',
  bold: 'Uma página, um objetivo: levar o visitante até o formulário de visita.'
}, {
  id: 'pulse',
  name: 'Pulse',
  type: 'SaaS',
  stack: ['React', 'TypeScript', 'Tailwind'],
  year: '2024',
  palette: ['#F4F3F2', '#8E45FF', '#FF9222'],
  text: 'Site de produto e dashboard de onboarding para uma plataforma de agendamento. Componentes reutilizáveis e um design system enxuto para o time continuar evoluindo.',
  bold: 'Do Figma ao deploy em seis semanas, com acessibilidade AA em todas as telas.'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.DisplayHeading = __ds_scope.DisplayHeading;

__ds_ns.GlowBackground = __ds_scope.GlowBackground;

__ds_ns.SelectionFrame = __ds_scope.SelectionFrame;

__ds_ns.Sticker = __ds_scope.Sticker;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.FolderTab = __ds_scope.FolderTab;

__ds_ns.InfoList = __ds_scope.InfoList;

__ds_ns.ProfileCard = __ds_scope.ProfileCard;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

})();
