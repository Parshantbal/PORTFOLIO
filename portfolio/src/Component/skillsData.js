function tx(y,fs,fill,t){return '<text x="24" y="'+y+'" text-anchor="middle" font-size="'+fs+'" font-weight="700" fill="'+fill+'" stroke="none">'+t+'</text>'}
var SH='M7 5h34l-3 33-14 5-14-5z';
export var IC={
html5:'<path d="'+SH+'" fill="#E34F26"/>'+tx(30,20,'#fff','5'),
css3:'<path d="'+SH+'" fill="#1572B6"/>'+tx(30,20,'#fff','3'),
react:'<g fill="none" stroke="#61DAFB" stroke-width="2.4"><ellipse cx="24" cy="24" rx="19" ry="7.5"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="3" fill="#61DAFB"/>',
js:'<rect x="5" y="5" width="38" height="38" rx="4" fill="#F7DF1E"/>'+tx(34,18,'#111','JS'),
node:'<path d="M24 3l18 10.5v21L24 45 6 34.500v-21z" fill="#339933"/>'+tx(30,17,'#fff','N'),
express:tx(31,24,'#222','ex'),
mongo:'<path d="M24 3c7 7 11 15 8 25-1.400 4-4 7-8 10-4-3-6.600-6-8-10-3-10 1-18 8-25z" fill="#47A248"/><path d="M24 38v8" stroke="#3D7D3E" stroke-width="2.600" fill="none"/>',
mysql:'<path d="M9 11v26c0 3 6.700 5.500 15 5.500S39 40 39 37V11" fill="none" stroke="#4479A1" stroke-width="3"/><path d="M9 24c0 3 6.700 5.500 15 5.500S39 27 39 24" fill="none" stroke="#4479A1" stroke-width="3"/><ellipse cx="24" cy="11" rx="15" ry="5.500" fill="#F29111" stroke="#4479A1" stroke-width="3"/>',
git:'<g stroke="#F05032" stroke-width="3" fill="none"><path d="M14 16v16"/><path d="M34 26c0 7-20 2-20 6"/></g><g fill="#F05032"><circle cx="14" cy="12" r="4.500"/><circle cx="14" cy="36" r="4.500"/><circle cx="34" cy="22" r="4.500"/></g>',
github:'<circle cx="24" cy="24" r="20" fill="#181717"/>'+tx(29,15,'#fff','GH'),
figma:'<rect x="14" y="4" width="10" height="13" rx="5" fill="#F24E1E"/><rect x="24" y="4" width="10" height="13" rx="5" fill="#FF7262"/><rect x="14" y="17" width="10" height="13" rx="5" fill="#A259FF"/><circle cx="29" cy="23.500" r="5.500" fill="#1ABCFE"/><path d="M14 35.500a5 5 0 0 1 5-5h5v5a5 5 0 0 1-10 0z" fill="#0ACF83"/>',
vscode:'<g fill="none" stroke="#007ACC" stroke-width="4"><path d="M17 14L7 24l10 10"/><path d="M31 14l10 10-10 10"/><path d="M27 9l-6 30"/></g>',
tailwind:'<path fill="#06B6D4" d="M8 17c2-6 6-9 12-9 9 0 10 7 18 7 3 0 5-1 7-3-2 6-6 9-12 9-9 0-10-7-18-7-3 0-5 1-7 3z"/><path fill="#06B6D4" transform="translate(0 14)" d="M8 17c2-6 6-9 12-9 9 0 10 7 18 7 3 0 5-1 7-3-2 6-6 9-12 9-9 0-10-7-18-7-3 0-5 1-7 3z"/>',
gsap:'<rect x="5" y="5" width="38" height="38" rx="12" fill="#88CE02"/>'+tx(31,16,'#0e100f','GS')
};
export var S=[
["React","react",90,"Jordan Walke, Meta · 2013","JavaScript library for building fast UIs from reusable components.","#20232A"],
["JavaScript","js",88,"Brendan Eich, Netscape · 1995","The language of the web; runs in every browser and on servers too."],
["HTML5","html5",95,"Tim Berners-Lee · 1991","Structures every web page. HTML5 became a W3C standard in 2014."],
["CSS3","css3",92,"Håkon W. Lie · 1994","Styles web pages; CSS3 brought animations, rounded corners and more."],
["Tailwind CSS","tailwind",85,"Adam Wathan · 2017","Utility-first CSS framework: style directly with small class names."],
["GSAP","gsap",75,"Jack Doyle, GreenSock · 2008","Powerful JavaScript library for smooth web animations."],
["Node.js","node",80,"Ryan Dahl · 2009","Runs JavaScript outside the browser, built on Chrome's V8 engine."],
["Express","express",78,"TJ Holowaychuk · 2010","Minimal, fast web framework for building APIs on Node.js."],
["MongoDB","mongo",78,"MongoDB Inc. (10gen) · 2009","NoSQL database that stores data as flexible JSON-like documents."],
["MySQL","mysql",72,"Widenius & Axmark · 1995","Popular open-source relational database that uses SQL."],
["Git","git",82,"Linus Torvalds · 2005","Distributed version control system to track code changes."],
["GitHub","github",85,"Tom Preston-Werner & team · 2008","Hosts Git repos for collaboration; Microsoft-owned since 2018."],
["Figma","figma",70,"Dylan Field & Evan Wallace · 2016","Browser-based design tool for UI, prototypes and teamwork."],
["VS Code","vscode",95,"Microsoft · 2015","Free, lightweight code editor with extensions and built-in Git."]
];
