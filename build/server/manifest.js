const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.png","images/baycharge-logo-1_small.png","images/hero-ev-kia.jpg","robots.txt"]),
	mimeTypes: {".png":"image/png",".jpg":"image/jpeg",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.SdjECQmJ.js",app:"_app/immutable/entry/app.D_UYpL1_.js",imports:["_app/immutable/entry/start.SdjECQmJ.js","_app/immutable/chunks/CuNosSpE.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/C6Oo4B76.js","_app/immutable/entry/app.D_UYpL1_.js","_app/immutable/chunks/BapAUJpM.js","_app/immutable/chunks/BpSOiVBt.js","_app/immutable/chunks/UvjNQJyj.js","_app/immutable/chunks/DUDpDsLK.js","_app/immutable/chunks/DrplOfL-.js","_app/immutable/chunks/C6Oo4B76.js","_app/immutable/chunks/BKWntG-s.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./chunks/0-CQbI1aak.js')),
			__memo(() => import('./chunks/1-DP4TH-Pj.js')),
			__memo(() => import('./chunks/2-7NHbLVLA.js')),
			__memo(() => import('./chunks/3-CH-0B0HP.js')),
			__memo(() => import('./chunks/4-CY0zIryx.js')),
			__memo(() => import('./chunks/5-D_Rz03bl.js')),
			__memo(() => import('./chunks/6-meiyCbHj.js')),
			__memo(() => import('./chunks/7-BtDNDkMC.js')),
			__memo(() => import('./chunks/8-DZ7shJsL.js')),
			__memo(() => import('./chunks/9-BJ0oBn-l.js')),
			__memo(() => import('./chunks/10-lG5hvZcr.js')),
			__memo(() => import('./chunks/11-Ci8FMVpx.js')),
			__memo(() => import('./chunks/12-rsRENKlg.js')),
			__memo(() => import('./chunks/13-CfDiLqhs.js')),
			__memo(() => import('./chunks/14-BEtrB99u.js')),
			__memo(() => import('./chunks/15-DJg3l_eX.js')),
			__memo(() => import('./chunks/16-PrzUl49a.js')),
			__memo(() => import('./chunks/17-yfdNFHpu.js')),
			__memo(() => import('./chunks/18-D1SAU2iO.js')),
			__memo(() => import('./chunks/19-DpGADp5S.js')),
			__memo(() => import('./chunks/20-ByyoEI9J.js')),
			__memo(() => import('./chunks/21-CcdbyQLX.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/admin",
				pattern: /^\/admin\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/admin/blog",
				pattern: /^\/admin\/blog\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/admin/blog/[id]",
				pattern: /^\/admin\/blog\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/admin/monetization",
				pattern: /^\/admin\/monetization\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/admin/providers",
				pattern: /^\/admin\/providers\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/admin/stations",
				pattern: /^\/admin\/stations\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/api/auth/[...all]",
				pattern: /^\/api\/auth(?:\/([^]*))?\/?$/,
				params: [{"name":"all","optional":false,"rest":true,"chained":true}],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-Dmq6hAlG.js'))
			},
			{
				id: "/api/map/stations",
				pattern: /^\/api\/map\/stations\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-R5Hfb9uk.js'))
			},
			{
				id: "/blog",
				pattern: /^\/blog\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/blog/[slug]",
				pattern: /^\/blog\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/cities",
				pattern: /^\/cities\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/cities/county/[county]",
				pattern: /^\/cities\/county\/([^/]+?)\/?$/,
				params: [{"name":"county","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/city/[city]",
				pattern: /^\/city\/([^/]+?)\/?$/,
				params: [{"name":"city","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/city/[state]/[city]",
				pattern: /^\/city\/([^/]+?)\/([^/]+?)\/?$/,
				params: [{"name":"state","optional":false,"rest":false,"chained":false},{"name":"city","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/connectors",
				pattern: /^\/connectors\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/counties",
				pattern: /^\/counties\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/logout",
				pattern: /^\/logout\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('./chunks/_server.ts-BNU21pru.js'))
			},
			{
				id: "/map",
				pattern: /^\/map\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/stations",
				pattern: /^\/stations\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 21 },
				endpoint: null
			},
			{
				id: "/station/[id]",
				pattern: /^\/station\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 20 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set([]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
