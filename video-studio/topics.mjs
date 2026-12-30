// Every video: one website script (web) and one separate TikTok script (tt). *stars* mark highlighted words.
export const S='https://mrppc.pk';export const a=n=>'/public/assets/'+n+'.webp';
export const s=(h,say,o={})=>({h,say,...o});
export const end=(h,say)=>({h,say,cta:1});
export const PH='Call or WhatsApp 0343 5853835.';
const COL={google:['#6ea8ff','#34a853'],meta:['#5c9bff','#e775d5'],tiktok:['#25f4ee','#fe2c55'],amazon:['#ff9900','#ffd28a'],ebay:['#78a7ff','#ffdf55'],etsy:['#f2884f','#f5d9b6'],ms:['#4fc3f7','#7fba00'],li:['#63a9ef','#a5d8ed'],yt:['#ff5a64','#ffcc00'],disp:['#b59aff','#75e3d6'],main:['#c5f943','#b899ff']};
export const T=(id,path,col,title,desc,web,tt)=>({id,url:S+path,A:COL[col][0],B:COL[col][1],title,desc,web,tt});
const shots=[['hirecook','HireCook.pk'],['txmed','TXMed Internal Medicine'],['pinetravel','Pine Travel'],['meralawyer','MeraLawyer.pk'],['kaghannaran','Kaghan Naran'],['availjob','AvailJob']];
export const CORE=[
T('home','/','main','PPC Expert in Islamabad, Pakistan','What Syed Mudassir Shah does and how paid ads turn into customers.',[
 s('Turn clicks into *customers*','You are paying for clicks. The question is, how many of them become customers?',{img:a('growth')}),
 s('One expert, *ten ad platforms*','Syed Mudassir Shah is a PPC expert in Islamabad with 15 years of experience. He manages Google, Meta, TikTok, Amazon and six more platforms.',{sig:'orbit'}),
 s('What you *actually* get','You work with him directly. Tracking is fixed first, so every call and WhatsApp lead is counted. Then wasted spend is cut every week.',{bg:'paper',list:['Direct access|No account manager in between','Real tracking|Calls, forms and WhatsApp','Weekly checks|Waste gets cut early']}),
 s('Better, *month by month*','That is how a good account usually improves. More leads, at a lower cost for each one.',{sig:'grow'}),
 end('Start with a *free audit*','Start with a free audit of your ads. '+PH)],[
 s('Your ads get clicks. *Where are the customers?*','Your ads are getting clicks. So where are the customers?',{bg:'accent',now:1}),
 s('Usually it is *one of these*','Usually it is one of three things. Wrong searches, broken tracking, or a page that does not convert.',{bg:'paper',bad:1,list:['Wrong searches','Broken tracking','Weak landing page']}),
 s('*15 years* of fixing this','Syed Mudassir Shah has been fixing this for 15 years, across ten ad platforms.',{sig:'orbit'}),
 end('Get a *free audit*','Send him your account for a free audit. mrppc.pk, link in bio.')]),
T('services','/services/','main','PPC services: ten ad platforms','Which ad platform suits which business, in one minute.',[
 s('Ten platforms. *Which one is yours?*','There are ten major ad platforms. You do not need all of them. You need the right one first.',{sig:'tiles'}),
 s('Match the platform to the *buyer*','If people already search for what you sell, start with Google or Microsoft. If they need to see it first, use Meta, TikTok or YouTube.',{bg:'paper',list:['They search for it|Google and Microsoft Ads','They need to see it|Meta, TikTok, YouTube','They shop on a marketplace|Amazon, eBay, Etsy','You sell to companies|LinkedIn Ads']}),
 s('Then *bring them back*','Most visitors leave without buying. Display and remarketing bring the interested ones back.',{sig:'follow'}),
 end('Not sure where to *start?*','Not sure where to start? Ask for a free audit and Syed Mudassir Shah will tell you honestly. '+PH)],[
 s('Stop running ads on *the wrong app*','You might be running ads on the completely wrong app.',{bg:'accent',now:1}),
 s('Do people *search* for it?','Do people search for what you sell? Google. Do they need to see it? Meta or TikTok. Selling to companies? LinkedIn.',{bg:'paper',list:['They search it|Google Ads','They need to see it|Meta and TikTok','You sell to companies|LinkedIn Ads']}),
 s('Ten platforms, *one expert*','Syed Mudassir Shah manages all ten, so he has no reason to push you to the wrong one.',{sig:'tiles'}),
 end('Ask which one *fits you*','Ask him which one fits you. mrppc.pk, link in bio.')]),
T('about','/about/','main','About Syed Mudassir Shah','Meet the PPC expert behind MrPPC.pk.',[
 s('Who is behind *MrPPC.pk?*','Who is actually behind MrPPC.pk? One person, not a call centre.',{img:a('arrow')}),
 s('*15 years* in paid ads','Syed Mudassir Shah has spent 15 years in pay per click advertising, across search, social, video and marketplaces.',{sig:'years'}),
 s('How he *works*','He starts with your business, not the platform. What you sell, who buys it, and what a customer is worth. Then the ads follow.',{bg:'paper',list:['Business first|Offer, margins and customers','Measure what matters|Leads and sales, not likes','Plain reports|You see every change']}),
 s('Based in *Rawalpindi*','His office is in Scheme 3, Rawalpindi, close to Islamabad. He works with clients across Pakistan and abroad.',{sig:'map'}),
 end('Talk to *Syed directly*','Want to talk it through? '+PH)],[
 s('Who is *really* running your ads?','Do you know who is really running your ads?',{bg:'accent',now:1}),
 s('*Often, it is not* who you met','Often you meet the senior, then a junior gets your account.',{bg:'paper',vs:['The usual way|You meet the expert, then someone else runs it','With Syed|The person you talk to does the work']}),
 s('*15 years*, hands on','Syed Mudassir Shah has 15 years in PPC, and he manages every account himself.',{sig:'years'}),
 end('Meet the *actual person*','Meet him in Rawalpindi, or on WhatsApp. mrppc.pk.')]),
T('our-approach','/our-approach/','main','How a PPC campaign should be run','The four steps from first audit to steady growth.',[
 s('Good ads start *before* the ad','Most campaigns fail before the first ad goes live. The planning was skipped.',{img:a('search')}),
 s('Four steps, *in order*','So here is the process. Discover, plan, launch, then learn and improve.',{sig:'path',p:{s:['Discover','Plan','Launch','Improve']}}),
 s('What happens *in each*','First we understand your business and check old data. Then we choose platforms, budget and tracking. Only then do ads go live, with close checks in the first weeks.',{bg:'paper',steps:['Discover|Business, customers, past data','Plan|Platform, budget, tracking','Launch|Go live, check closely']}),
 s('Then it gets *sharper*','After launch, every month repeats the same loop. Review, cut waste, test, and move budget to what works.',{sig:'grow'}),
 end('Begin with *step one*','Step one is a free conversation. '+PH)],[
 s('You launched the ad *too early*','If your campaign flopped, you probably launched it too early.',{bg:'accent',now:1}),
 s('The order *matters*','The order matters. Discover. Plan. Launch. Improve. Most people start at step three.',{sig:'path',p:{s:['Discover','Plan','Launch','Improve']}}),
 s('Skip this, *lose money*','Skip tracking, and you will never know which ad brought the customer.',{bg:'paper',vs:['No tracking|You guess, and keep paying','Tracking first|You know which ad worked']}),
 end('Do it *in order*','Want it done in the right order? mrppc.pk, link in bio.')]),
T('portfolio','/portfolio/','main','Portfolio: websites built for ad traffic','A look at 17 websites and what makes a page ready for ads.',[
 s('The ad worked. *Did the page?*','An ad only buys the visit. The page has to do the rest.',{img:a('commerce')}),
 s('17 real *websites*','These are some of the 17 websites in our portfolio, built by Inventive Clicks for clinics, travel brands, staffing agencies and legal services.',{sig:'shots',p:{i:shots}}),
 s('What makes a page *ad ready*','Before sending paid traffic to any page, check four things. Does it match the ad? Can people contact you in one tap? Is it tracked? Is it fast on mobile data?',{bg:'paper',list:['Matches the ad','One tap to call or WhatsApp','Every lead is tracked','Fast on mobile data']}),
 end('Is your page *ready?*','Want your page checked before you spend on ads? '+PH)],[
 s('Your ad is fine. *Your website is the problem*','Your ad might be fine. Your website might be the problem.',{bg:'accent',now:1}),
 s('Look at *these*','Look at how these pages work. One clear offer, and one clear button.',{sig:'shots',p:{i:shots.slice(0,5)}}),
 s('Check yours *right now*','Now open yours on your phone. Can someone WhatsApp you without scrolling?',{bg:'paper',list:['Matches the ad','WhatsApp button visible','Opens fast on mobile data']}),
 end('Get your page *checked*','Get your page checked free. mrppc.pk, link in bio.')]),
T('contact','/contact/','main','How to contact MrPPC.pk','Call, WhatsApp or send a campaign brief for a free PPC audit.',[
 s('Three ways to *start*','Getting started is simple, and the first conversation is free.',{sig:'call'}),
 s('Have these *ready*','To make it useful, have three things ready. What you sell, who you want to reach, and what a good result looks like for you.',{bg:'paper',list:['What do you sell?|Products, services, your website','Who do you want?|City, country, type of customer','What is success?|Calls, orders or bookings']}),
 s('What happens *next*','Syed looks at your account or your plan, shows you where money is being lost, and suggests a first step. You decide from there.',{steps:['Free review|Your account or your idea','Honest findings|Where money leaks','A first step|You decide']}),
 end('Talk to *Syed*',PH+' Or visit Scheme 3, Rawalpindi.')],[
 s('Send *one WhatsApp message*','Before you spend another rupee on ads, send one WhatsApp message.',{bg:'accent',now:1}),
 s('Just tell him *this*','Just say three things. What you sell, where you sell it, and what you are spending now.',{sig:'chat',p:{m:[[0,'Hi! I sell shoes online','all over Pakistan'],[1,'Great. How much do','you spend on ads?'],[0,'Not sure it is','working honestly'],[1,'Send me access,','I will check free']]}}),
 s('You get a *free review*','You get a free review, and a straight answer.',{sig:'audit'}),
 end('Message *today*','0343 5853835. Save it now.')]),
T('blog','/blog/','main','The MrPPC.pk blog','Free PPC guides written in plain language.',[
 s('Free PPC advice, *no jargon*','There is a lot of bad advice about ads online. So we wrote our own guides, in plain language.',{img:a('search')}),
 s('18 guides *and counting*','You will find 18 guides. What Google Ads costs in Pakistan, Facebook against Google, Amazon profit maths, and how to hire the right expert in Islamabad.',{sig:'posts',p:{l:[[0,'How much does Google|Ads cost in Pakistan?'],[1,'Facebook Ads or|Google Ads?'],[3,'Amazon PPC for|Pakistani sellers'],[0,'How to choose a|PPC expert'],[7,'LinkedIn Ads for|software houses'],[2,'TikTok Ads that|actually sell']]}}),
 s('Each guide *includes*','Each one has a quick answer at the top, simple examples, and the questions people really ask.',{bg:'paper',list:['A quick answer first','Simple worked examples','Common questions answered']}),
 end('Read one *today*','Read them free at mrppc.pk. And if you get stuck, call Syed. 0343 5853835.')],[
 s('Read this *before you pay an agency*','Read this before you pay anyone to run your ads.',{bg:'accent',now:1}),
 s('18 *free* guides','18 free guides. Real costs, real mistakes, and the exact questions to ask.',{sig:'posts',p:{l:[[0,'How much does Google|Ads cost in Pakistan?'],[0,'8 questions to ask|a PPC expert'],[1,'Facebook Ads or|Google Ads?'],[3,'Amazon PPC for|Pakistani sellers'],[2,'TikTok Ads that|actually sell']]}}),
 s('No email. *No course.*','No sign up, and nobody trying to sell you a course.',{bg:'paper',list:['No sign up','No jargon','No course to buy']}),
 end('Start *reading*','mrppc.pk, then tap Blog. Link in bio.')]),

T('google-ads','/services/google-ads/','google','Google Ads explained','How Google Ads brings leads, and what an expert manages.',[
 s('They are *already searching* for you','Right now, someone near you is typing what you sell into Google.',{img:a('search')}),
 s('Be the *answer*','Google Ads puts you in front of that search. They search, they see your ad, they call. You pay for the click.',{sig:'serp',p:{q:'dentist in islamabad',ad:'Your Clinic | Same Day Visits',s:'Open today. Call or book online in minutes.',u:'yourclinic.pk'}}),
 s('The catch is *wasted clicks*','But without care, you also pay for the wrong searches. People looking for jobs, courses, or free things. An expert blocks those every week.',{sig:'terms'}),
 s('What gets *managed*','Syed Mudassir Shah handles Search, Shopping and Performance Max, sets up tracking, and tests ads and landing pages.',{bg:'paper',list:['Search, Shopping, Performance Max','Call and WhatsApp tracking','Negative keywords every week','Ad and landing page tests']}),
 end('Get a *free Google Ads review*','Get a free Google Ads review. '+PH)],[
 s('You are paying for people looking for *a job*','You are paying Google for clicks from people looking for a job.',{bg:'accent',now:1}),
 s('Check your *search terms*','Open your search terms report. Jobs, courses, free. You paid for all of those.',{sig:'terms'}),
 s('Block them. *Today.*','Add them as negative keywords, and that money goes to real buyers instead.',{sig:'serp',p:{q:'dentist in islamabad',ad:'Your Clinic | Same Day Visits',s:'Open today. Call or book online.',u:'yourclinic.pk'}}),
 end('Want it *checked free?*','Want someone to check it free? mrppc.pk, link in bio.')]),
T('meta-ads','/services/meta-ads/','meta','Facebook and Instagram ads explained','Why boosting is not a strategy, and what works instead.',[
 s('Boosting a post is *not a strategy*','Pressing the boost button feels like advertising. Mostly, it buys you likes.',{img:a('social')}),
 s('Ads that start *conversations*','Proper Meta Ads look for people likely to message, enquire or buy. In Pakistan, that often means ads that open a WhatsApp chat.',{sig:'feed'}),
 s('From chat to *customer*','The ad starts it. Your reply finishes it. Quick answers turn far more chats into bookings.',{sig:'chat'}),
 s('What gets *managed*','Syed Mudassir Shah plans the objective, the audience, creative tests, the Pixel, and retargeting for people who nearly bought.',{bg:'paper',list:['The right objective','Creative tests, not guesses','Pixel and Conversions API','Retargeting warm visitors']}),
 end('Get a *free Meta Ads review*','Get a free review of your Facebook and Instagram ads. '+PH)],[
 s('Stop pressing *Boost*','Stop pressing the boost button.',{bg:'accent',now:1}),
 s('Boost buys *likes*','Boost mostly finds people who like posts. You need people who send messages.',{bg:'paper',vs:['Boosted post|Likes, and very little control','WhatsApp campaign|People who start a chat with you']}),
 s('Same budget, *different button*','In Ads Manager, choose a messages objective and send them to WhatsApp.',{sig:'feed'}),
 end('Need help *setting it up?*','Need help setting it up? mrppc.pk, link in bio.')]),
T('tiktok-ads','/services/tiktok-ads/','tiktok','TikTok Ads explained','Why the first two seconds decide everything.',[
 s('You have *two seconds*','On TikTok, you have about two seconds before the thumb moves.',{img:a('social')}),
 s('The hook *decides*','A strong opening keeps people watching. A weak one loses most of them, no matter how good the rest is.',{sig:'tik'}),
 s('So we *test hooks*','That is why we do not make one video and hope. We test several openings, pause the weak ones, and put the budget behind the winners.',{sig:'board'}),
 s('What gets *managed*','Syed Mudassir Shah handles video ideas, Spark Ads with creators, tracking, and fresh versions before results drop.',{bg:'paper',list:['Hooks and simple scripts','Spark Ads with creators','Pixel and lead tracking','Fresh creative on time']}),
 end('Plan your *first TikTok ads*','Plan your first TikTok ads. '+PH)],[
 s('This ad had *2 seconds*','I had two seconds to stop you. It worked.',{bg:'accent',now:1}),
 s('That is the *whole game*','That is the whole game on TikTok ads. Lose them at the start, and the rest does not matter.',{sig:'tik'}),
 s('Test *nine*, keep *two*','So do not make one perfect video. Make several rough ones, and keep the winners.',{sig:'board'}),
 end('Want *hook ideas?*','Want hook ideas for your business? mrppc.pk, link in bio.')]),
T('amazon-ads','/services/amazon-ads/','amazon','Amazon PPC explained','How Amazon ads, organic rank and profit connect.',[
 s('On Amazon, page two is *invisible*','A great product on page two of Amazon might as well not exist.',{img:a('commerce')}),
 s('Ads buy *the first sales*','Sponsored Products put you on the first page. And when those sales come in, your organic rank can climb too.',{sig:'shelf'}),
 s('But know *your number*','But every seller needs one number first. Break even ACoS. Profit before ads, divided by price. Go above it for long, and every ad sale loses money.',{sig:'acos'}),
 s('What gets *managed*','Syed Mudassir Shah manages Sponsored Products, Brands and Display, weekly search terms, and bids set from your real margin.',{bg:'paper',list:['Sponsored Products, Brands, Display','Weekly search term clean up','Bids based on real margin']}),
 end('Get a *free Amazon PPC review*','Get a free Amazon PPC review. '+PH)],[
 s('Your Amazon ads may be *losing money on every sale*','Your Amazon ads could be losing money on every single sale.',{bg:'accent',now:1}),
 s('Do *this* maths','Do this maths. Price, minus fees, minus product cost. Divide what is left by the price. That is your break even ACoS.',{sig:'acos'}),
 s('Above it? *You are paying to sell*','If your ACoS is above that number, you are paying people to take your product.',{bg:'paper',vs:['ACoS above break even|Every ad sale loses money','ACoS below break even|Every ad sale adds profit']}),
 end('Get it *checked*','Get your account checked free. mrppc.pk, link in bio.')]),
T('ebay-ads','/services/ebay-ads/','ebay','eBay Promoted Listings explained','How to set an ad rate that grows sales and protects margin.',[
 s('That suggested ad rate is *not free*','eBay suggests an ad rate, you click accept, and it quietly comes out of your margin.',{img:a('commerce')}),
 s('Visibility up, *margin down*','Raise the rate and you get more visibility. But you keep less from each sale. The job is finding the sweet spot.',{sig:'rate'}),
 s('Where the money *goes*','Take a fifty dollar sale. After eBay fees, the ad fee, postage and the item, only a small part is yours.',{sig:'water'}),
 s('What gets *managed*','Syed Mudassir Shah sets rates product by product, fixes weak listings first, and reports the profit, not just the sales.',{bg:'paper',list:['Ad rate for each product','Listings fixed before ads','Profit reported clearly']}),
 end('Get a *free listings review*','Get a free Promoted Listings review. '+PH)],[
 s('Do not click *accept*','Do not click accept on that eBay ad rate.',{bg:'accent',now:1}),
 s('Follow the *$50*','Follow a fifty dollar sale. Fees, ads, postage, the item. Look what is left.',{sig:'water'}),
 s('Find *your* sweet spot','Now double the ad rate, and watch your margin disappear. Set it per product instead.',{sig:'rate'}),
 end('Get your rates *checked*','Get your rates checked free. mrppc.pk, link in bio.')]),
T('etsy-ads','/services/etsy-ads/','etsy','Etsy Ads explained','Which listings to promote, and when to start.',[
 s('Lots of views. *No orders?*','Your Etsy shop gets views, but the orders are not coming.',{img:a('commerce')}),
 s('Promote *the right few*','Do not advertise the whole shop. Put the budget behind the listings people already love.',{sig:'etsy'}),
 s('The first photo *wins the click*','On Etsy the first photo does most of the selling. So test it. Same product, two photos, and keep the winner.',{sig:'ab'}),
 s('And start *early*','Gift buyers search weeks before the day. Start your ads three to four weeks ahead of each peak.',{sig:'seasons'}),
 end('Get a *free Etsy Ads review*','Get a free Etsy Ads review. '+PH)],[
 s('Your Etsy photo is *costing you orders*','Your first photo is costing you Etsy orders.',{bg:'accent',now:1}),
 s('Same ring, *two photos*','Same ring. Plain background, or a styled shot. Test both, because the click rate can be very different.',{sig:'ab'}),
 s('Then promote *only winners*','Then promote only your best listings, not the whole shop.',{sig:'etsy'}),
 end('Need a *second opinion?*','Need a second opinion on your shop? mrppc.pk, link in bio.')]),
T('microsoft-ads','/services/microsoft-ads/','ms','Microsoft and Bing Ads explained','Why Bing still matters for businesses selling abroad.',[
 s('Nobody uses Bing? *Offices do*','You may think nobody uses Bing. But on many office computers, it is the default.',{img:a('search')}),
 s('Buyers *at their desks*','Microsoft Ads reaches people on Bing, Yahoo and Edge. In the US and UK, that includes managers comparing suppliers during work.',{sig:'desk',p:{q:'crm software for small business',ad:'Your CRM | Free Trial',u:'yourcrm.com'}}),
 s('Show up in *their* hours','If you sell abroad from Pakistan, run your ads on the buyer\'s clock, not yours.',{sig:'heat'}),
 s('What gets *managed*','Syed Mudassir Shah imports your Google campaigns, then checks bids, budgets and tracking, because they rarely suit Bing as they are.',{bg:'paper',list:['Careful Google Ads import','UET conversion tracking','LinkedIn profile targeting','Ads on the buyer\'s schedule']}),
 end('Is Bing *worth it for you?*','Find out if Bing is worth it for you. '+PH)],[
 s('Your competitors *forgot about Bing*','Your competitors probably forgot about Bing. Good.',{bg:'accent',now:1}),
 s('Who is *on it?*','Selling to the US or UK? Many office workers search on Bing, because it came with the computer.',{sig:'desk',p:{q:'offshore development team',ad:'Your Software House',u:'yourcompany.com'}}),
 s('Mind the *clock*','Just run your ads in their office hours, not Pakistan time.',{sig:'heat'}),
 end('Check your *keywords*','Get your keywords checked on Bing, free. mrppc.pk.')]),
T('linkedin-ads','/services/linkedin-ads/','li','LinkedIn Ads explained','Reaching decision makers without wasting budget.',[
 s('Sell to companies? *Find the boss*','If you sell to companies, one right person is worth more than a thousand random clicks.',{img:a('social')}),
 s('Narrow it *down*','LinkedIn lets you choose by job, seniority, industry and company size. Millions of members become a short list of real buyers.',{sig:'target',}),
 s('Judge it on *deals*','Clicks cost more here, so clicks are the wrong thing to count. Count qualified leads, meetings and deals.',{sig:'pipe'}),
 s('What gets *managed*','Syed Mudassir Shah helps you build an offer worth clicking, plus lead forms, retargeting and fast follow up.',{bg:'paper',list:['An offer buyers want','Lead forms with good questions','Retargeting engaged people','Follow up that is fast']}),
 end('Check *your audience size*','Find out how many of your buyers are on LinkedIn. '+PH)],[
 s('LinkedIn ads are *not expensive*','LinkedIn ads are not expensive. Bad targeting is.',{bg:'accent',now:1}),
 s('From everyone to *the right few*','Job. Seniority. Industry. Company size. Now you are only paying to reach people who can say yes.',{sig:'target'}),
 s('Then offer something *useful*','And do not ask for a meeting in the first ad. Offer something useful first.',{bg:'paper',vs:['Book a call now|To someone who never heard of you','Free cost guide|Useful first, meeting later']}),
 end('Selling to *companies?*','Selling to companies? mrppc.pk, link in bio.')]),
T('youtube-ads','/services/youtube-ads/','yt','YouTube Ads explained','The five seconds that decide a video ad.',[
 s('Everyone waits for *Skip*','Be honest. When an ad starts on YouTube, you are waiting for the skip button.',{img:a('social')}),
 s('So win *five seconds*','So the first five seconds must do the work. Say who you are, and name the problem you solve.',{sig:'player'}),
 s('One idea, *three cuts*','Then use one idea in three shapes. Wide for normal videos, tall for Shorts, and square for the feed.',{sig:'cuts'}),
 s('What gets *managed*','Syed Mudassir Shah plans the hook, picks the format, and can reach people who recently searched for what you sell.',{bg:'paper',list:['The first five seconds','The right format','People who searched for it','Leads, not only views']}),
 end('Have a *video idea?*','Have a video, or just an idea? '+PH)],[
 s('You always skip. *So does everyone*','You always skip YouTube ads. So do your customers.',{bg:'accent',now:1}),
 s('Beat the *button*','So put your name and their problem in the first five seconds, before that button appears.',{sig:'player'}),
 s('Film once, *cut three ways*','Film it once. Then cut it wide, tall and square.',{sig:'cuts'}),
 end('Get a *video plan*','Get a plan for your video. mrppc.pk, link in bio.')]),
T('display-remarketing','/services/display-remarketing/','disp','Display and remarketing explained','How to bring back visitors who left.',[
 s('Most visitors *leave*','Most people who visit your website leave, and never come back on their own.',{img:a('growth')}),
 s('Bring them *back*','Remarketing changes that. They see your product, they leave, your ad finds them again, and they return to buy.',{sig:'follow'}),
 s('Without being *annoying*','But nobody likes being followed. So we cap how often each person sees the ad, and stop showing it to people who already bought.',{sig:'freq'}),
 s('What gets *managed*','Syed Mudassir Shah builds separate audiences, blocks junk websites and games, and shows each group the right message.',{bg:'paper',list:['Separate audience groups','Junk apps and sites blocked','A sensible frequency cap','Buyers excluded']}),
 end('Get a *remarketing check*','See how many visitors you could bring back. '+PH)],[
 s('They looked. *They left.*','They looked at your product. Then they left.',{bg:'accent',now:1}),
 s('It is *not over*','It is not over. One reminder on another site can bring them back.',{sig:'follow'}),
 s('But do not *stalk them*','But not twenty times a day. Cap it. A few times a week is plenty.',{sig:'freq'}),
 end('Bring them *back*','Bring your visitors back. mrppc.pk, link in bio.')]),
];
export const ALL=async()=>[...CORE,...(await import('./blogs.mjs')).BLOGS];
