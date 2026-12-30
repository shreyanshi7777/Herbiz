const businesses = [
  {name:"Bloom & Thread",owner:"Aarohi M.",category:"Handmade",desc:"Thoughtful handmade accessories and textile gifts.",emoji:"🧶",bg:"#f2e5ed"},
  {name:"The Millet Table",owner:"Nisha R.",category:"Food",desc:"Wholesome millet snacks made in small batches.",emoji:"🌾",bg:"#e9efdf"},
  {name:"Studio Aakaar",owner:"Divya K.",category:"Art",desc:"Illustrations, custom artwork and creative workshops.",emoji:"🎨",bg:"#eee7f5"},
  {name:"Mitti & More",owner:"Sana P.",category:"Handmade",desc:"Earth-friendly home décor inspired by local craft.",emoji:"🏺",bg:"#f3e8dd"},
  {name:"Rang Studio",owner:"Meera S.",category:"Fashion",desc:"Colourful everyday wear with a personal touch.",emoji:"🧵",bg:"#f6e4e8"},
  {name:"Digital Saheli",owner:"Kavya T.",category:"Services",desc:"Friendly digital support for small local businesses.",emoji:"💻",bg:"#e5edf1"}
];
const businessGrid=document.getElementById("businessGrid");
function renderBusinesses(){
 const q=document.getElementById("businessSearch").value.toLowerCase();
 const cat=document.getElementById("categoryFilter").value;
 const filtered=businesses.filter(b=>(cat==="all"||b.category===cat)&&[b.name,b.owner,b.category,b.desc].join(" ").toLowerCase().includes(q));
 businessGrid.innerHTML=filtered.length?filtered.map(b=>`<article class="business-card"><div class="business-art" style="background:${b.bg}">${b.emoji}</div><div class="business-info"><span class="category">${b.category}</span><h3>${b.name}</h3><p>${b.desc}</p><span class="business-owner">Founded by ${b.owner}</span></div></article>`).join(""):`<div class="empty-results">No businesses found. Try another search or category.</div>`;
}
document.getElementById("businessSearch").addEventListener("input",renderBusinesses);
document.getElementById("categoryFilter").addEventListener("change",renderBusinesses);
renderBusinesses();

const quotes=[
 ["You don't have to have it all figured out to take the next step.","A reminder for today"],
 ["Your progress does not need to look like anyone else's.","A reminder for today"],
 ["Every skill you learn and every small step counts.","A reminder for today"],
 ["You are allowed to begin before you feel completely ready.","A reminder for today"],
 ["Your idea deserves the chance to grow. Keep showing up for it.","A reminder for today"],
 ["A slow day does not erase all the progress you have made.","A reminder for today"]
];
let quoteIndex=0;
document.getElementById("newQuote").addEventListener("click",()=>{quoteIndex=(quoteIndex+1)%quotes.length;document.getElementById("quoteText").textContent=quotes[quoteIndex][0];document.getElementById("quoteAuthor").textContent="— "+quotes[quoteIndex][1];});

const form=document.getElementById("portfolioForm");
const storageKey="herbiz_portfolio_v1";
let achievements=JSON.parse(localStorage.getItem(storageKey)||"[]");
function renderPortfolio(){
 const name=localStorage.getItem("herbiz_owner")||"Your name";
 const business=localStorage.getItem("herbiz_business")||"Your business or project";
 document.getElementById("previewName").textContent=name;
 document.getElementById("previewBusiness").textContent=business;
 const list=document.getElementById("achievementList");
 if(!achievements.length){list.innerHTML='<div class="empty-state"><span>✧</span><p>Your achievements will appear here. Add your first milestone!</p></div>';return;}
 list.innerHTML=achievements.map((a,i)=>`<article class="achievement-item"><strong>${escapeHTML(a.title)}</strong><p>${escapeHTML(a.details||"A milestone worth celebrating.")}</p><small>${escapeHTML(a.date||"Achievement")} · Added to portfolio</small></article>`).join("");
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
form.addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("ownerName").value.trim();
 const business=document.getElementById("portfolioBusiness").value.trim();
 const title=document.getElementById("achievementTitle").value.trim();
 const details=document.getElementById("achievementDetails").value.trim();
 const date=document.getElementById("achievementDate").value.trim();
 if(!name||!title)return;
 localStorage.setItem("herbiz_owner",name);localStorage.setItem("herbiz_business",business||"Your business or project");
 achievements.unshift({title,details,date});
 localStorage.setItem(storageKey,JSON.stringify(achievements));
 renderPortfolio();form.reset();document.getElementById("formMessage").textContent="Achievement added to your portfolio!";
});
renderPortfolio();


// Community feed prototype: posts, local media previews, likes, comments and connections.
const seedPosts = [
 {id:1,name:"Ananya Rao",role:"Founder · Bloom & Thread",avatar:"🧵",followers:842,time:"2 hours ago",caption:"Trying a new collection of handwoven tote bags using leftover fabric. What colours would you love to see next? Looking for feedback and a local photographer to collaborate with.",image:"assets/handmade-textile.webp",likes:38,comments:["The earthy colours look lovely!","Would love to collaborate on product photography."]},
 {id:2,name:"Mira's Kitchen",role:"Small food business · Hyderabad",avatar:"🍱",followers:1260,time:"Yesterday",caption:"Our millet snack sampler is ready for its first weekend market! Open to connecting with retailers and other food founders. Happy to exchange notes on packaging too.",image:"assets/women-business-market.webp",likes:64,comments:["Congratulations! Wishing you a great launch."]},
 {id:3,name:"Kavya Design Lab",role:"Independent designer",avatar:"🎨",followers:506,time:"2 days ago",caption:"Early sketches for a simple brand identity kit made for first-time founders. What would make a design service like this more useful to a small business?",image:"https://images.unsplash.com/photo-1455390582262-044c cas?auto=format&fit=crop&w=1000&q=80",likes:21,comments:[]}
];
// Fix a deliberately simple fallback-safe third sample image URL.
seedPosts[2].image="assets/women-collaboration.webp";
const postFeed=document.getElementById("postFeed");
let posts=JSON.parse(localStorage.getItem("herbiz_posts_v1")||"null")||seedPosts;
let selectedMedia=null;
function savePosts(){localStorage.setItem("herbiz_posts_v1",JSON.stringify(posts));}
function renderPosts(){
 postFeed.innerHTML=posts.map(post=>`<article class="post-card" data-post-id="${post.id}">
  <div class="post-head"><div class="post-avatar">${post.avatar||"✿"}</div><div class="post-author"><strong>${escapeHTML(post.name)}</strong><small>${escapeHTML(post.role||"HerBiz member")} · ${escapeHTML(post.time||"Just now")} · ${post.followers||0} followers</small></div><button class="connect-button ${post.connected?"connected":""}" data-connect="${post.id}">${post.connected?"✓ Connected":"+ Connect"}</button></div>
  <p class="post-caption">${escapeHTML(post.caption)}</p>
  ${post.image?`<img class="post-media" src="${post.image}" alt="Business idea shared by ${escapeHTML(post.name)}" loading="lazy">`:""}
  ${post.video?`<video class="post-media" src="${post.video}" controls></video>`:""}
  <div class="post-actions"><button data-like="${post.id}" class="${post.liked?"liked":""}">${post.liked?"♥":"♡"} ${post.likes} Likes</button><button data-focus-comment="${post.id}">◯ ${post.comments.length} Comments</button><button data-share="${post.id}">↗ Share</button></div>
  <div class="comment-list">${post.comments.map(c=>`<p>${escapeHTML(c)}</p>`).join("")}</div>
  <form class="post-comments" data-comment-form="${post.id}"><input name="comment" placeholder="Add a helpful suggestion..." aria-label="Write a comment" required><button type="submit">Comment</button></form>
 </article>`).join("");
}
postFeed.addEventListener("click",e=>{
 const like=e.target.closest("[data-like]");if(like){const p=posts.find(x=>x.id==like.dataset.like);p.liked=!p.liked;p.likes+=p.liked?1:-1;savePosts();renderPosts();return;}
 const connect=e.target.closest("[data-connect]");if(connect){const p=posts.find(x=>x.id==connect.dataset.connect);p.connected=!p.connected;savePosts();renderPosts();return;}
 const focus=e.target.closest("[data-focus-comment]");if(focus){postFeed.querySelector(`[data-comment-form="${focus.dataset.focusComment}"] input`).focus();return;}
 const share=e.target.closest("[data-share]");if(share){const p=posts.find(x=>x.id==share.dataset.share);if(navigator.clipboard)navigator.clipboard.writeText(p.caption).then(()=>alert("Post text copied. Share it with your network!"));else alert(p.caption);}
});
postFeed.addEventListener("submit",e=>{
 const form=e.target.closest("[data-comment-form]");if(!form)return;e.preventDefault();
 const p=posts.find(x=>x.id==form.dataset.commentForm);const value=new FormData(form).get("comment").trim();if(value){p.comments.push("You: "+value);savePosts();renderPosts();}
});
const mediaInput=document.getElementById("postMedia");
mediaInput.addEventListener("change",()=>{
 const file=mediaInput.files[0];selectedMedia=null;const preview=document.getElementById("uploadPreview");preview.innerHTML="";
 if(!file)return;
 if(file.size>20*1024*1024){alert("Please choose a file smaller than 20 MB for this demo.");mediaInput.value="";return;}
 selectedMedia={file,url:URL.createObjectURL(file),type:file.type};
 preview.innerHTML=file.type.startsWith("video/")?`<video controls src="${selectedMedia.url}"></video>`:`<img src="${selectedMedia.url}" alt="Selected post preview">`;
});
document.getElementById("postForm").addEventListener("submit",e=>{
 e.preventDefault();const caption=document.getElementById("postCaption").value.trim();if(!caption)return;
 const post={id:Date.now(),name:localStorage.getItem("herbiz_owner")||"You",role:localStorage.getItem("herbiz_business")||"HerBiz member",avatar:"✿",followers:128,time:"Just now",caption,likes:0,comments:[],liked:false};
 if(selectedMedia){if(selectedMedia.type.startsWith("video/"))post.video=selectedMedia.url;else post.image=selectedMedia.url;}
 posts.unshift(post);savePosts();renderPosts();e.target.reset();document.getElementById("uploadPreview").innerHTML="";selectedMedia=null;
});
renderPosts();

const translations={
 en:{navHome:"Home",navExplore:"Explore",navResources:"Resources",navPortfolio:"My portfolio",navCommunity:"Community",getStarted:"Get started",heroEyebrow:"A space to learn, connect & grow",heroTitle:'Your business has a story. <em>Let it grow.</em>',heroLead:"A welcoming space for women entrepreneurs to showcase their work, find useful opportunities and build confidence—one step at a time.",exploreBtn:"Explore businesses",buildPortfolio:"Build your portfolio →",heroProof:"Made to help women-owned ideas get seen.",smallSteps:"Small steps matter",keepGoing:"Keep growing at your pace",featuredMaker:"FEATURED MAKER",handmade:"Handmade with heart",youBelong:"You belong here",yourJourney:"Your journey is worth sharing",stat1:"Showcase your work",stat2:"Discover opportunities",stat3:"Grow with community",discoverEyebrow:"DISCOVER & SUPPORT",exploreTitle:'Good ideas deserve <em>to be found.</em>',exploreLead:"Explore businesses created with creativity, courage and care.",listBusiness:"List your business →",searchPlaceholder:"Search businesses or products...",allCategories:"All categories",dailyBoost:"HER DAILY BOOST",boostTitle:'A little reminder for <em>your big journey.</em>',newMotivation:"New motivation ↻",learnGrow:"LEARN & GROW",resourcesTitle:'Helpful things, <em>all in one place.</em>',resourcesLead:"Take the next step with practical information and learning resources.",resource1Title:"Start your business",resource1Text:"Understand the basics of planning, registration and getting started.",resource2Title:"Funding & schemes",resource2Text:"Explore official information about schemes and financial support.",resource3Title:"Marketing skills",resource3Text:"Learn how to tell your brand story and reach more customers.",learnMore:"Explore resource ↗",resourceDisclaimer:"Resource links lead to external websites. Please check eligibility and details on official pages.",yourStory:"YOUR STORY, YOUR SPACE",portfolioTitle:'Build a portfolio that <em>speaks for you.</em>',portfolioLead:"Bring your milestones, skills and achievements together so customers and collaborators can understand your journey.",addAchievement:"Add to your portfolio",yourName:"Your name",businessName:"Business / project name",achievementTitle:"Achievement or milestone",achievementDetails:"Tell us a little about it",achievementDate:"Date or year",addToPortfolio:"Add achievement +",portfolioPreview:"PORTFOLIO PREVIEW",milestones:"Milestones & achievements",emptyPortfolio:"Your achievements will appear here. Add your first milestone!",portfolioTip:"Tip: Include awards, completed training, customer milestones, exhibitions, collaborations and skills.",together:"GROW TOGETHER",communityTitle:'Every journey can <em>inspire another.</em>',communityLead:"A few stories to remind you that progress comes in many forms.",storyFashion:"Handmade fashion",storyFood:"Home food business",storyArt:"Independent artist",footerText:"A space for women to build, share and grow.",madeWith:"Made with purpose"},
 hi:{navHome:"होम",navExplore:"खोजें",navResources:"संसाधन",navPortfolio:"मेरा पोर्टफोलियो",navCommunity:"समुदाय",getStarted:"शुरू करें",heroEyebrow:"सीखने, जुड़ने और आगे बढ़ने की जगह",heroTitle:'आपके व्यवसाय की एक कहानी है। <em>इसे आगे बढ़ाएँ।</em>',heroLead:"महिला उद्यमियों के लिए एक स्वागतपूर्ण मंच, जहाँ वे अपना काम दिखा सकती हैं, अवसर खोज सकती हैं और आत्मविश्वास बढ़ा सकती हैं।",exploreBtn:"व्यवसाय देखें",buildPortfolio:"अपना पोर्टफोलियो बनाएँ →",heroProof:"महिलाओं के व्यवसायों को पहचान दिलाने के लिए।",smallSteps:"छोटे कदम भी मायने रखते हैं",keepGoing:"अपनी गति से आगे बढ़ें",featuredMaker:"विशेष निर्माता",handmade:"दिल से बनाया गया",youBelong:"यह जगह आपकी भी है",yourJourney:"आपकी यात्रा साझा करने योग्य है",stat1:"अपना काम दिखाएँ",stat2:"अवसर खोजें",stat3:"समुदाय के साथ बढ़ें",discoverEyebrow:"खोजें और सहयोग करें",exploreTitle:'अच्छे विचारों को <em>पहचान मिलनी चाहिए।</em>',exploreLead:"रचनात्मकता और मेहनत से बने व्यवसायों को देखें।",listBusiness:"अपना व्यवसाय जोड़ें →",searchPlaceholder:"व्यवसाय या उत्पाद खोजें...",allCategories:"सभी श्रेणियाँ",dailyBoost:"आज की प्रेरणा",boostTitle:'आपकी बड़ी यात्रा के लिए <em>एक छोटा सा संदेश।</em>',newMotivation:"नई प्रेरणा ↻",learnGrow:"सीखें और आगे बढ़ें",resourcesTitle:'उपयोगी जानकारी, <em>एक ही जगह।</em>',resourcesLead:"व्यावहारिक जानकारी और सीखने के संसाधनों के साथ अगला कदम बढ़ाएँ।",resource1Title:"व्यवसाय शुरू करें",resource1Text:"योजना, पंजीकरण और शुरुआत की मूल बातें समझें।",resource2Title:"वित्त और योजनाएँ",resource2Text:"योजनाओं और वित्तीय सहायता की आधिकारिक जानकारी देखें।",resource3Title:"मार्केटिंग कौशल",resource3Text:"अपने ब्रांड की कहानी बताना और ग्राहकों तक पहुँचना सीखें।",learnMore:"संसाधन देखें ↗",resourceDisclaimer:"लिंक बाहरी वेबसाइटों पर जाते हैं। पात्रता और जानकारी आधिकारिक वेबसाइट पर जाँचें।",yourStory:"आपकी कहानी, आपकी जगह",portfolioTitle:'ऐसा पोर्टफोलियो बनाएँ जो <em>आपकी पहचान बताए।</em>',portfolioLead:"अपनी उपलब्धियाँ, कौशल और अनुभव एक जगह रखें ताकि ग्राहक और सहयोगी आपकी यात्रा समझ सकें।",addAchievement:"पोर्टफोलियो में जोड़ें",yourName:"आपका नाम",businessName:"व्यवसाय / प्रोजेक्ट का नाम",achievementTitle:"उपलब्धि या महत्वपूर्ण पड़ाव",achievementDetails:"इसके बारे में थोड़ा बताएँ",achievementDate:"तारीख या वर्ष",addToPortfolio:"उपलब्धि जोड़ें +",portfolioPreview:"पोर्टफोलियो पूर्वावलोकन",milestones:"उपलब्धियाँ और पड़ाव",emptyPortfolio:"आपकी उपलब्धियाँ यहाँ दिखेंगी। पहली उपलब्धि जोड़ें!",portfolioTip:"पुरस्कार, प्रशिक्षण, ग्राहक उपलब्धियाँ, प्रदर्शनियाँ, सहयोग और कौशल शामिल करें।",together:"साथ मिलकर आगे बढ़ें",communityTitle:'हर यात्रा किसी और को <em>प्रेरित कर सकती है।</em>',communityLead:"कुछ कहानियाँ जो याद दिलाती हैं कि प्रगति कई रूपों में आती है।",storyFashion:"हस्तनिर्मित फैशन",storyFood:"घरेलू खाद्य व्यवसाय",storyArt:"स्वतंत्र कलाकार",footerText:"महिलाओं के निर्माण, साझा करने और आगे बढ़ने की जगह।",madeWith:"उद्देश्य के साथ बनाया गया"},
 te:{navHome:"హోమ్",navExplore:"అన్వేషించండి",navResources:"వనరులు",navPortfolio:"నా పోర్ట్‌ఫోలియో",navCommunity:"కమ్యూనిటీ",getStarted:"ప్రారంభించండి",heroEyebrow:"నేర్చుకోవడానికి, కలవడానికి, ఎదగడానికి ఒక వేదిక",heroTitle:'మీ వ్యాపారానికి ఒక కథ ఉంది. <em>దాన్ని ఎదగనివ్వండి.</em>',heroLead:"మహిళా వ్యాపారవేత్తలు తమ పనిని చూపించడానికి, అవకాశాలను తెలుసుకోవడానికి, ఆత్మవిశ్వాసాన్ని పెంచుకోవడానికి ఒక ఆహ్వానించే వేదిక.",exploreBtn:"వ్యాపారాలను చూడండి",buildPortfolio:"మీ పోర్ట్‌ఫోలియో రూపొందించండి →",heroProof:"మహిళల వ్యాపారాలకు గుర్తింపు తీసుకురావడానికి.",smallSteps:"చిన్న అడుగులూ ముఖ్యమే",keepGoing:"మీ వేగంతో ముందుకు సాగండి",featuredMaker:"ప్రత్యేక సృష్టికర్త",handmade:"మనసుతో తయారు చేసినవి",youBelong:"ఈ వేదిక మీకోసమే",yourJourney:"మీ ప్రయాణం పంచుకోవడానికి విలువైనది",stat1:"మీ పనిని చూపించండి",stat2:"అవకాశాలను కనుగొనండి",stat3:"కమ్యూనిటీతో ఎదగండి",discoverEyebrow:"కనుగొనండి & మద్దతు ఇవ్వండి",exploreTitle:'మంచి ఆలోచనలు <em>గుర్తింపు పొందాలి.</em>',exploreLead:"సృజనాత్మకత, ధైర్యం, శ్రద్ధతో రూపొందిన వ్యాపారాలను చూడండి.",listBusiness:"మీ వ్యాపారాన్ని జోడించండి →",searchPlaceholder:"వ్యాపారాలు లేదా ఉత్పత్తులను వెతకండి...",allCategories:"అన్ని వర్గాలు",dailyBoost:"నేటి ప్రేరణ",boostTitle:'మీ పెద్ద ప్రయాణానికి <em>ఒక చిన్న గుర్తుచూపు.</em>',newMotivation:"కొత్త ప్రేరణ ↻",learnGrow:"నేర్చుకోండి & ఎదగండి",resourcesTitle:'ఉపయోగకరమైన విషయాలు, <em>ఒకే చోట.</em>',resourcesLead:"ప్రాయోగిక సమాచారం, అభ్యాస వనరులతో తదుపరి అడుగు వేయండి.",resource1Title:"వ్యాపారాన్ని ప్రారంభించండి",resource1Text:"ప్రణాళిక, నమోదు, ప్రారంభానికి సంబంధించిన ప్రాథమిక విషయాలు తెలుసుకోండి.",resource2Title:"నిధులు & పథకాలు",resource2Text:"పథకాలు మరియు ఆర్థిక సహాయంపై అధికారిక సమాచారాన్ని చూడండి.",resource3Title:"మార్కెటింగ్ నైపుణ్యాలు",resource3Text:"మీ బ్రాండ్ కథను చెప్పడం, ఎక్కువ మంది కస్టమర్లను చేరుకోవడం నేర్చుకోండి.",learnMore:"వనరును చూడండి ↗",resourceDisclaimer:"వనరుల లింకులు ఇతర వెబ్‌సైట్‌లకు తీసుకెళ్తాయి. అర్హత, వివరాలను అధికారిక పేజీల్లో తనిఖీ చేయండి.",yourStory:"మీ కథ, మీ వేదిక",portfolioTitle:'మీ గురించి చెప్పే <em>పోర్ట్‌ఫోలియోను రూపొందించండి.</em>',portfolioLead:"మీ విజయాలు, నైపుణ్యాలు, అనుభవాలను ఒకచోట చేర్చి మీ ప్రయాణాన్ని ఇతరులకు తెలియజేయండి.",addAchievement:"పోర్ట్‌ఫోలియోకు జోడించండి",yourName:"మీ పేరు",businessName:"వ్యాపారం / ప్రాజెక్ట్ పేరు",achievementTitle:"విజయం లేదా ముఖ్యమైన మైలురాయి",achievementDetails:"దాని గురించి కొంచెం చెప్పండి",achievementDate:"తేదీ లేదా సంవత్సరం",addToPortfolio:"విజయాన్ని జోడించండి +",portfolioPreview:"పోర్ట్‌ఫోలియో ప్రివ్యూ",milestones:"విజయాలు & మైలురాళ్లు",emptyPortfolio:"మీ విజయాలు ఇక్కడ కనిపిస్తాయి. మొదటి మైలురాయిని జోడించండి!",portfolioTip:"అవార్డులు, శిక్షణ, కస్టమర్ విజయాలు, ప్రదర్శనలు, భాగస్వామ్యాలు, నైపుణ్యాలను చేర్చండి.",together:"కలిసి ఎదగండి",communityTitle:'ప్రతి ప్రయాణం మరొకరికి <em>స్ఫూర్తినిస్తుంది.</em>',communityLead:"ప్రగతి అనేక రూపాల్లో ఉంటుందని గుర్తుచేసే కొన్ని కథలు.",storyFashion:"హ్యాండ్‌మేడ్ ఫ్యాషన్",storyFood:"ఇంటి ఆహార వ్యాపారం",storyArt:"స్వతంత్ర కళాకారిణి",footerText:"మహిళలు నిర్మించడానికి, పంచుకోవడానికి, ఎదగడానికి ఒక వేదిక.",madeWith:"లక్ష్యంతో రూపొందించబడింది"}
};
function setLanguage(lang){
 const dict=translations[lang]||translations.en;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key])el.innerHTML=dict[key];});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const key=el.dataset.i18nPlaceholder;if(dict[key])el.placeholder=dict[key];});
 document.documentElement.lang=lang;
 localStorage.setItem("herbiz_language",lang);
}
const languageSelect=document.getElementById("languageSelect");
languageSelect.value=localStorage.getItem("herbiz_language")||"en";
languageSelect.addEventListener("change",e=>setLanguage(e.target.value));
setLanguage(languageSelect.value);
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
