// Blog post videos. Facts and examples match each post.
import {s,end,PH,T as mk,a} from './topics.mjs';
const T=(id,col,title,desc,web,tt)=>({...mk(id,'/blog/'+id+'/',col,title,desc,web,tt),blog:1});
const READ='The full guide is free at mrppc.pk. ';
export const BLOGS=[
T('ppc-expert-in-islamabad','main','How to choose a PPC expert in Islamabad','The questions to ask before you hire anyone.',[
 s('Hiring a *PPC expert* in Islamabad?','Looking for a PPC expert in Islamabad? Anyone can say they are one. Here is how to check.',{sig:'map'}),
 s('Ask *these first*','Ask who will manage your campaigns each week. Ask if the account will be in your name. And ask how they track calls and WhatsApp.',{bg:'paper',list:['Who manages it weekly?|Get a name, not our team','Is the account in my name?|It should always be yours','How do you track leads?|Calls, forms and WhatsApp']}),
 s('Then *listen*','A good expert asks about your customers before recommending a platform. If the answer is only clicks and impressions, walk away.',{vs:['We guarantee number one|And they only report impressions','Who are your best customers?|And they show you real leads']}),
 end('Read all *8 questions*',READ+'Or ask Syed Mudassir Shah these questions yourself. 0343 5853835.')],[
 s('*Do not hire* a PPC expert yet','Do not hire a PPC expert in Islamabad until you ask this.',{bg:'accent',now:1}),
 s('*Who owns* the account?','Who owns the ad account? If the answer is not you, walk away.',{bg:'paper',vs:['We will use our account|You leave with nothing','It is your account|History, data and audiences stay yours']}),
 s('Check them *properly*','Then ask who manages it each week, and how they track WhatsApp leads.',{list:['Who manages it weekly?','How do you track leads?','What if we stop?']}),
 end('8 questions, *free*','All eight questions are on mrppc.pk. Link in bio.')]),
T('google-ads-expert-in-islamabad','google','Google Ads expert in Islamabad','The location setting that wastes the most money, and how to fix it.',[
 s('One setting *wastes the most*','One small setting wastes more money in Islamabad accounts than any other. Location.',{sig:'map'}),
 s('In, or just *interested in?*','By default, Google can show your ad to people who are only interested in Islamabad. That could be someone in Karachi reading about the city.',{vs:['Interested in Islamabad|Someone in Karachi reading about it','In Islamabad|Someone near your shop today']}),
 s('Think in *sectors*','Then write for how people here search. They add F-7, G-11, or Bahria Town to what they need.',{sig:'serp',p:{q:'dentist near f-8 markaz',ad:'Dental Clinic in F-8 Markaz',s:'Evening slots open. Call or WhatsApp.',u:'yourclinic.pk/f8'}}),
 s('And count *every call*','Finally, track calls and WhatsApp chats, not just clicks. That is how you know what is working.',{bg:'paper',list:['Phone calls','WhatsApp chats','Form enquiries','Map directions']}),
 end('Get your *settings checked*','Syed Mudassir Shah will check your settings free. '+PH)],[
 s('Islamabad business? *Check this setting*','If you run Google Ads in Islamabad, check this setting now.',{bg:'accent',now:1}),
 s('*Presence*, not interest','Open location options. Choose presence, not presence or interest.',{bg:'paper',vs:['Presence or interest|Pays for clicks from Karachi','Presence|Only people in your area']}),
 s('Then target *by sector*','Now build your area by sector. F-7, G-11, DHA, Saddar.',{sig:'map'}),
 end('Want it *done for you?*','Want it checked for you? mrppc.pk, link in bio.')]),
T('meta-ads-expert-in-islamabad','meta','Meta Ads expert in Islamabad','How Facebook and Instagram ads become WhatsApp leads.',[
 s('The ad worked. *The reply did not*','Many Islamabad businesses have good ads, and still lose the customer. It happens after the message arrives.',{sig:'chat',p:{m:[[0,'Price please?',''],[1,'Please call us',''],[0,'...',''],[0,'Never mind, found','another place']]}}),
 s('Reply like *this*','Answer the price question. Reply fast. And follow up with people who asked but did not book.',{sig:'chat',p:{m:[[0,'Price please?',''],[1,'Rs 3,500, and it','takes 45 minutes'],[1,'Friday 6pm in F-10','suits you?'],[0,'Yes, book me in','']]}}),
 s('Plan around *the calendar*','Timing matters here too. Ramadan, Eid, wedding season and admissions all change what people buy.',{bg:'paper',list:['Ramadan|Food, fashion, evening activity','Eid|Fashion, salons, gifts','Wedding season|Halls, salons, photographers','Admissions|Schools and academies']}),
 end('Turn chats into *customers*','For help with your Meta Ads in Islamabad, talk to Syed Mudassir Shah. 0343 5853835.')],[
 s('Never reply *Please call*','Never reply, please call, when someone asks your price.',{bg:'accent',now:1}),
 s('You just *lost them*','They messaged because they do not want to call. And someone else already answered.',{sig:'chat',p:{m:[[0,'Price please?',''],[1,'Please call us',''],[0,'...',''],[0,'Never mind, found','another place']]}}),
 s('Do *this* instead','Give the price. Offer a time. Ask one easy question.',{sig:'chat',p:{m:[[0,'Price please?',''],[1,'Rs 3,500, and it','takes 45 minutes'],[1,'Friday 6pm in F-10','suits you?'],[0,'Yes, book me in','']]}}),
 end('More *leads from chats*','More tips like this at mrppc.pk. Link in bio.')]),
T('tiktok-ads-expert-in-islamabad','tiktok','TikTok Ads expert in Islamabad','Local video ideas that stop the scroll.',[
 s('The best TikTok ads *do not look like ads*','The best TikTok ads look like a post from someone you would follow.',{sig:'tik',p:{cap:['The drink everyone','in F-7 is ordering']}}),
 s('Ideas for *Islamabad*','A cafe can film the signature drink being made. A clothing brand, one kurta with three looks for Eid. A teacher, one exam mistake.',{bg:'paper',list:['Cafe in F-7|Behind the counter','Clothing brand|One kurta, three looks','Academy in G-11|One exam mistake','Gym in E-11|Day 1 against day 30']}),
 s('Test *several hooks*','Then test several openings, because nobody can guess the winner. Not even an expert.',{sig:'board'}),
 end('Plan your *first videos*','Plan yours with Syed Mudassir Shah. '+PH)],[
 s('*3 video ideas* for Islamabad','Three TikTok ideas you can film today in Islamabad.',{bg:'accent',now:1}),
 s('*Film these*','One. Behind the counter, making your best seller. Two. One product, three ways to use it. Three. The mistake most customers make.',{bg:'paper',steps:['Behind the counter','One product, three ways','A common mistake']}),
 s('*First line* first','Start talking in the first second. No logo, no intro.',{sig:'tik',p:{cap:['One kurta,','three looks for Eid']}}),
 end('More *ideas free*','More ideas on mrppc.pk. Link in bio.')]),
T('amazon-ads-expert-in-islamabad','amazon','Amazon Ads expert in Islamabad','A phased launch plan for sellers going global.',[
 s('From Islamabad to *the Amazon shelf*','You can run an Amazon business from Islamabad. But the launch needs a plan.',{sig:'route'}),
 s('Launch in *four phases*','Think in four phases. First, get sales, data and reviews. Then learn which searches convert. Then grow the winners. And then bring costs down.',{sig:'path',p:{s:['Launch','Learn','Grow','Profit']}}),
 s('Early ads *cost more*','A higher ACoS in the first weeks is normal. What matters is setting a time limit, and moving towards profit.',{bg:'paper',list:['Weeks 1 to 4|First sales and data','Weeks 4 to 8|Find the winning searches','Months 2 to 4|Scale what sells','After month 4|Protect the margin']}),
 end('Plan your *launch*','Plan your launch with Syed Mudassir Shah. '+PH)],[
 s('Your Amazon launch has *no deadline*','The biggest Amazon launch mistake? No deadline for losing money.',{bg:'accent',now:1}),
 s('Set *four phases*','Launch, learn, grow, profit. Give each one a date.',{sig:'path',p:{s:['Launch','Learn','Grow','Profit']}}),
 s('Selling *from Islamabad?*','You can do all of this from Islamabad, if the plan is clear.',{sig:'route'}),
 end('Get the *full plan*','The full plan is free on mrppc.pk. Link in bio.')]),
T('ebay-ads-expert-in-islamabad','ebay','eBay Ads expert in Islamabad','Taking over an eBay store in the first 90 days.',[
 s('Taking over an *eBay store?*','Many people in Islamabad manage eBay stores for owners in the UK and US. The first ninety days matter most.',{sig:'path',p:{s:['Understand','Fix','Test','Report']}}),
 s('First, *change nothing*','For two weeks, change nothing major. Download the ad reports, and ask the owner about margins.',{bg:'paper',steps:['Days 1 to 14|Read reports, ask about margins','Days 15 to 30|Stop promoting loss makers','Days 31 to 60|Test rates step by step']}),
 s('Then set *rates by product*','Then remove promotion from items that lose money, and test rates one product at a time.',{sig:'rate'}),
 end('Need a *steady hand?*','Need help with an eBay store? '+PH)],[
 s('New eBay client? *Touch nothing*','You just got a new eBay store to manage. Touch nothing.',{bg:'accent',now:1}),
 s('*Read* before you change','Spend two weeks reading reports and asking about margins. Then act.',{bg:'paper',steps:['Read the reports','Stop the loss makers','Test one rate at a time']}),
 s('Because *profit* hides here','Because after the fees, some best sellers are not making anything.',{sig:'water'}),
 end('Full *90 day plan*','The full ninety day plan is on mrppc.pk. Link in bio.')]),
T('etsy-ads-expert-in-islamabad','etsy','Etsy Ads expert in Islamabad','A 60 day plan for a newer Etsy shop.',[
 s('A new Etsy shop needs *patience*','Newer Etsy shops have few reviews, and that makes ads harder. So do not start with ads.',{sig:'etsy'}),
 s('Start with *your listings*','Spend the first two weeks on your best ten to fifteen listings. Better titles, tags and first photos.',{sig:'ab'}),
 s('A simple *60 day plan*','Then start small and leave it alone. After a month, drop listings that get clicks but no orders.',{bg:'paper',steps:['Days 1 to 15|Improve 10 to 15 listings','Days 16 to 30|Small, steady budget','Days 31 to 60|Cut losers, test photos']}),
 end('Get a *second opinion*','Want a second opinion on your shop? '+PH)],[
 s('New Etsy shop? *Do not run ads yet*','New Etsy shop? Do not run ads yet.',{bg:'accent',now:1}),
 s('Fix *these* first','Fix your best ten listings first. Photo, title, tags.',{bg:'paper',list:['First photo','Title and tags','Shop policies']}),
 s('Then spend *a little*','Then promote only those, with a small daily budget. And stop changing it every day.',{sig:'etsy'}),
 end('Full *60 day plan*','The sixty day plan is free on mrppc.pk. Link in bio.')]),
T('microsoft-ads-expert-in-islamabad','ms','Microsoft Ads expert in Islamabad','Reaching overseas buyers on Bing, at the right hour.',[
 s('Your ads run *while buyers sleep*','A software house in Islamabad runs ads in office hours. For buyers in America, that is the middle of the night.',{sig:'heat'}),
 s('Follow *their clock*','So schedule ads on the buyer\'s clock. Then use Microsoft Ads to reach them on their work computers.',{sig:'desk',p:{q:'outsource software development',ad:'Development Team in Islamabad',u:'yourcompany.com'}}),
 s('Test it for *60 days*','Run a simple sixty day test. Check demand, launch small, block job searches, and compare the cost per lead with Google.',{bg:'paper',steps:['Weeks 1 to 2|Check demand, set up tracking','Weeks 3 to 4|Launch in buyer hours','Weeks 5 to 8|Compare cost per lead']}),
 end('Check your *demand on Bing*','Ask Syed Mudassir Shah to check your keywords on Bing. 0343 5853835.')],[
 s('It is *3 am* for your customer','You are running ads at three in the morning. For your customer.',{bg:'accent',now:1}),
 s('*Whose* office hours?','Selling to America from Islamabad? Your office hours are their night.',{sig:'heat'}),
 s('*Fix the schedule*','Set the schedule to their working day, and check Bing too. Offices use it.',{sig:'desk',p:{q:'outsource software development',ad:'Development Team in Islamabad',u:'yourcompany.com'}}),
 end('Get the *full guide*','The full guide is on mrppc.pk. Link in bio.')]),
T('linkedin-ads-expert-in-islamabad','li','LinkedIn Ads expert in Islamabad','How Islamabad companies win B2B clients abroad.',[
 s('They *do not know you* yet','A buyer in London has never heard of your Islamabad company. So do not open with, book a call.',{sig:'target'}),
 s('Offer something *useful*','Give them a reason to trust you first. A free technical audit. An honest cost guide. A case study with real numbers.',{bg:'paper',list:['Free technical audit','Honest offshore cost guide','Case study with outcomes','Short expert webinar']}),
 s('Build it over *90 days*','Month one, be seen. Month two, offer value. Month three, start the conversation.',{sig:'path',p:{s:['Be seen','Offer value','Talk']}}),
 end('Win *B2B clients*','Plan it with Syed Mudassir Shah. '+PH)],[
 s('Stop asking strangers to *book a call*','Stop asking strangers on LinkedIn to book a call.',{bg:'accent',now:1}),
 s('*Earn* it first','They have never heard of you. Give them something useful first.',{bg:'paper',vs:['Book a call|First message to a stranger','Free code review|Shows skill before any sale']}),
 s('Then take *90 days*','Be seen. Offer value. Then talk.',{sig:'path',p:{s:['Be seen','Offer value','Talk']}}),
 end('Full *90 day plan*','The ninety day plan is on mrppc.pk. Link in bio.')]),
T('youtube-ads-expert-in-islamabad','yt','YouTube Ads expert in Islamabad','One filming day, a full video campaign.',[
 s('One day of filming *is enough*','You do not need a film crew for YouTube Ads. One good filming day can be enough.',{sig:'cuts'}),
 s('Example: *a school in E-11*','Imagine a school before admissions. In one day, they film a campus tour, a six second reminder, a vertical clip, and one parent talking.',{bg:'paper',list:['45 second campus tour','6 second reminder','Vertical cut for Shorts','A short parent story']}),
 s('Show it to *the right parents*','Then show it to parents nearby who recently searched Google for schools.',{sig:'player'}),
 end('Plan your *filming day*','Plan your filming day with Syed Mudassir Shah. '+PH)],[
 s('*One day*. Four video ads.','One day of filming can give you four video ads.',{bg:'accent',now:1}),
 s('*Film this* list','A long version. A six second reminder. A vertical cut. And one customer talking.',{bg:'paper',steps:['The full story','6 second reminder','Vertical for Shorts','One customer talking']}),
 s('Same idea, *every screen*','One idea, cut for every screen.',{sig:'cuts'}),
 end('Get the *full plan*','See the full example on mrppc.pk. Link in bio.')]),
T('display-ads-expert-in-islamabad','disp','Display Ads expert in Islamabad','Remarketing for decisions that take weeks.',[
 s('Big decisions *take weeks*','Nobody chooses a school or a house in one visit. They look, they compare, they come back weeks later.',{sig:'follow'}),
 s('Change the message *over time*','So one banner is not enough. Show helpful reminders first, then proof, and a clear offer near the deadline.',{bg:'paper',steps:['First weeks|Admissions opening soon','Next|Campus tour and parent stories','Near the deadline|Open day and WhatsApp']}),
 s('And know *when to stop*','And limit how often they see it. A reminder is helpful. Ten in a day is not.',{sig:'freq'}),
 end('Bring them *back*','Get a free remarketing check from Syed Mudassir Shah. 0343 5853835.')],[
 s('Same banner for *30 days?*','Are you showing people the same banner for thirty days?',{bg:'accent',now:1}),
 s('*Change* the story','Week one, remind them. Then show proof. Then give a deadline.',{bg:'paper',steps:['Remind','Show proof','Give a deadline']}),
 s('And *cap it*','And cap it at a few views a week. Nobody likes being followed.',{sig:'freq'}),
 end('Free *remarketing guide*','The full guide is on mrppc.pk. Link in bio.')]),
T('google-ads-expert','google','What does a Google Ads expert do?','What a real expert does and how to check one.',[
 s('What does a *Google Ads expert* do?','What does a Google Ads expert actually do all week? Mostly, they stop you paying for the wrong clicks.',{sig:'terms'}),
 s('And *raise the quality*','They also raise your Quality Score. Better ads and better pages can mean you pay less for the same click.',{sig:'quality'}),
 s('Test them *live*','To spot a real one, ask for a live walkthrough. Ask what they do in the first thirty days, and how they handle Google\'s recommendations.',{bg:'paper',list:['Can you show me live?','What happens in 30 days?','Do you apply every Google tip?','Who owns the account?']}),
 end('Test *Syed Mudassir Shah*','Ask Syed Mudassir Shah the same questions. '+PH)],[
 s('*Fake* Google Ads expert? Ask this','Here is how to catch a fake Google Ads expert.',{bg:'accent',now:1}),
 s('The *one question*','Ask, do you apply all of Google\'s recommendations? If they say yes, keep looking.',{bg:'paper',vs:['Yes, we apply them all|Then who is protecting your budget?','Only the useful ones|And they can explain why']}),
 s('A real one *talks about this*','A real expert will talk about search terms, tracking and Quality Score.',{sig:'quality'}),
 end('More *checks*','More checks on mrppc.pk. Link in bio.')]),
T('google-ads-specialist','google','Google Ads specialist: skills that matter','Match types, and what happens in the first 30 days.',[
 s('Skill one: *match types*','A Google Ads specialist is judged on small skills. Here is the first. Match types.',{sig:'match'}),
 s('*Loose* or *tight*','Broad match reaches more people, and more wrong ones. Exact match stays close. A specialist knows when to use each.',{vs:['Broad, unwatched|Plumbing course clicks','Broad, with negatives|New buyers you did not expect']}),
 s('The first *30 days*','In the first thirty days, expect this order. Audit. Fix tracking. Rebuild what is broken. Then watch closely and report.',{bg:'paper',steps:['Days 1 to 5|Audit and listen','Days 6 to 10|Fix tracking','Days 11 to 20|Rebuild','Days 21 to 30|Watch and report']}),
 end('Get a *specialist review*','Get a free specialist review from Syed Mudassir Shah. 0343 5853835.')],[
 s('Brackets can *save your budget*','Two little brackets can save your Google Ads budget.',{bg:'accent',now:1}),
 s('*Broad, phrase, exact*','No brackets, and plumber can also bring you plumbing courses. With brackets, you stay close to what you sell.',{sig:'match'}),
 s('*Start tight*','Start tight, then open up slowly, with negative keywords ready.',{bg:'paper',steps:['Start with exact','Add phrase','Then test broad']}),
 end('Learn *the rest*','The other skills are on mrppc.pk. Link in bio.')]),
T('google-ads-consultant','google','When do you need a Google Ads consultant?','Consultant, manager or agency: which one fits.',[
 s('Consultant, manager *or agency?*','Consultant, manager or agency? People mix these up, and then pay for the wrong one.',{sig:'audit'}),
 s('The *difference*','A manager runs your account every day. An agency gives you a team. A consultant finds the problem and gives direction, while your team does the work.',{bg:'paper',list:['Manager|Runs the account daily','Agency|A full team, design included','Consultant|Diagnosis and direction']}),
 s('When a consultant *makes sense*','Call a consultant when results dropped and nobody knows why, or before you enter a new market.',{list:['Results dropped, no one knows why','Entering a new country','Checking your current provider','Training your own team']}),
 end('Book a *consultation*','Syed Mudassir Shah does both. Consulting, and hands on management. 0343 5853835.')],[
 s('You may *not need an agency*','You might not need an agency at all.',{bg:'accent',now:1}),
 s('*Which one* are you?','Need daily work? Get a manager. Need design and a team? An agency. Need answers? A consultant.',{bg:'paper',list:['Daily work|Manager','Design and a team|Agency','Just need answers|Consultant']}),
 s('Start with *a diagnosis*','Not sure? Start with an audit. Find the problem before you pay for a solution.',{sig:'audit'}),
 end('Get an *honest answer*','Get an honest answer at mrppc.pk. Link in bio.')]),
T('freelance-google-ads-specialist','google','How to hire a freelance Google Ads specialist','The ownership rule and the red flags.',[
 s('Hiring a *freelancer?*','A good freelance Google Ads specialist can be the best value you will find. A bad one can take your account with them.',{vs:['Their account, their card|You lose everything when they go','Your account, their access|You stay in control']}),
 s('Rule one: *you own it*','So follow one rule. The account is in your name, on your card. The freelancer only gets access.',{sig:'path',p:{s:['Your account','Invite them','They manage','You can remove']}}),
 s('Watch for *red flags*','And watch for red flags. Asking for your password. Guaranteed results. Or wanting your ad budget paid to them.',{bg:'paper',bad:1,list:['Asks for your password','Guarantees top position','Wants your ad budget','Goes quiet for weeks']}),
 end('Hire *with no risk*','Syed Mudassir Shah works inside your own account. '+PH)],[
 s('*Never* give them your password','Never give a freelancer your Google Ads password.',{bg:'accent',now:1}),
 s('Do *this* instead','Invite them as a user instead. You stay the owner, and you can remove them any time.',{sig:'path',p:{s:['Your account','Invite them','They manage','You can remove']}}),
 s('*Red flags*','And if they want your ad budget paid to them, run.',{bg:'paper',bad:1,list:['Asks for your password','Guarantees results','Wants your ad budget']}),
 end('Full *checklist*','The full checklist is on mrppc.pk. Link in bio.')]),
T('google-ads-cost-in-pakistan','google','How much does Google Ads cost in Pakistan?','Work out your own budget with simple maths.',[
 s('How much does Google Ads *cost in Pakistan?*','How much does Google Ads cost in Pakistan? There is no fixed price, and no minimum. But you can work out your own number.',{img:'/public/assets/growth.webp'}),
 s('Do the *maths*','Say you want 30 leads, and 5 percent of visitors contact you. You need 600 clicks. At 80 rupees each, that is 48 thousand rupees a month. These are example numbers.',{sig:'budget'}),
 s('Then *bring it down*','Too much? Block wrong searches, send people to a matching page, and focus on a smaller area first.',{bg:'paper',list:['Add negative keywords','Match the page to the ad','Start with a smaller area']}),
 end('Work out *your number*','For help with your own number, call Syed Mudassir Shah. 0343 5853835.')],[
 s('Google Ads budget: *stop guessing*','Stop guessing your Google Ads budget. Do this maths.',{bg:'accent',now:1}),
 s('*Leads first*','Start with the leads you want. Divide by your conversion rate. Multiply by the cost per click. That is your budget. These are example numbers.',{sig:'budget'}),
 s('*Too high?*','Too high? Pick a smaller area, or improve your page.',{bg:'paper',list:['Smaller area','Fewer, sharper keywords','A better landing page']}),
 end('Save *this one*','Save this. The full guide is on mrppc.pk.')]),
T('facebook-ads-vs-google-ads','main','Facebook Ads vs Google Ads','One question that decides where to start.',[
 s('Facebook Ads *or* Google Ads?','Facebook Ads or Google Ads? One question decides it.',{sig:'tiles'}),
 s('*Do they search* for it?','Do people already search for what you sell? If yes, start with Google. You are answering a need that already exists.',{sig:'serp',p:{q:'ac repair islamabad',ad:'AC Repair, Same Day',s:'Technician near you. Call now.',u:'youracrepair.pk'}}),
 s('Or do they need to *see it?*','If not, or if it sells when people see it, start with Facebook and Instagram. There, you create the need.',{sig:'feed'}),
 s('Later, use *both*','Most businesses end up using both. Just not on the first day.',{bg:'paper',steps:['Start with one','Make it profitable','Add the second']}),
 end('Which one is *yours?*','Not sure which one is yours? '+PH)],[
 s('Facebook or Google? *One question*','Facebook ads or Google ads? Answer one question.',{bg:'accent',now:1}),
 s('*Do people search it?*','Do people search for what you sell? AC repair, yes. So, Google.',{sig:'serp',p:{q:'ac repair islamabad',ad:'AC Repair, Same Day',s:'Technician near you. Call now.',u:'youracrepair.pk'}}),
 s('*Or do they see it, and want it?*','A new clothing brand? Nobody searches for it yet. So, Facebook and Instagram.',{sig:'feed'}),
 end('What do *you sell?*','What do you sell? Tell us in the comments.')]),
T('amazon-ppc-guide-for-pakistani-sellers','amazon','Amazon PPC for Pakistani sellers','ACoS, TACoS and a clean campaign structure.',[
 s('Two numbers *run Amazon ads*','Selling on Amazon from Pakistan? Two numbers will tell you almost everything.',{sig:'acos'}),
 s('ACoS *and* TACoS','ACoS is ad spend divided by ad sales. TACoS is ad spend divided by all sales. If TACoS falls while total sales grow, your ads are lifting organic sales too.',{bg:'paper',list:['ACoS|Ad spend ÷ ad sales','TACoS|Ad spend ÷ all sales']}),
 s('Keep campaigns *clean*','Then give every campaign one job. Auto finds new searches. Research tests them. Exact match gets most of the budget.',{sig:'path',p:{s:['Auto finds','Research tests','Exact sells']}}),
 end('Get the *full guide*',READ+'For a review of your account, call Syed Mudassir Shah. 0343 5853835.')],[
 s('Look at *TACoS*, not only ACoS','Amazon sellers, you may be watching the wrong number.',{bg:'accent',now:1}),
 s('*Here is why*','ACoS only counts ad sales. TACoS counts everything. If it goes down while sales go up, your ads are building real rank.',{bg:'paper',list:['ACoS|Ad spend ÷ ad sales','TACoS|Ad spend ÷ all sales']}),
 s('*Rank* is the goal','Because organic sales are the ones you do not pay for.',{sig:'shelf',p:{q:'leather wallet for men'}}),
 end('Full *guide free*','The full guide is on mrppc.pk. Link in bio.')]),
];
