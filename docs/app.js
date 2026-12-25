// The old GitHub Pages copy is retired: show nothing there, so it can't become a second, separate copy of someone's counts.
if(location.hostname.endsWith('github.io')){document.documentElement.innerHTML='<body style="font:16px system-ui;padding:40px">This page is no longer available.</body>';throw 0}
/* auto-update: if this copy came from a cache, move to the newest one. Raise the "build" meta tag in index.html with every release. */
const BUILD=document.querySelector('meta[name=build]').content;
(()=>{fetch(location.pathname+'?_='+Date.now(),{cache:'no-store'}).then(r=>r.text()).then(t=>{const m=t.match(/<meta name="build" content="([^"]+)"/);if(!m||m[1]===BUILD)return;const q=new URLSearchParams(location.search);if(q.get('v')===m[1])return;location.replace(location.pathname+'?v='+encodeURIComponent(m[1])+location.hash)}).catch(()=>{})})();
{
// Anonymous usage counter (docs/_worker.js): adds 1 to a daily total for this action. Sends only the action's name, "web" and the language.
const hit=event=>{try{navigator.sendBeacon('/count',JSON.stringify({event,source:'web',lang}))}catch(e){}};
// text that a person typed, or that came from outside, before it goes into HTML
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const P=['fajr','dhuhr','asr','maghrib','isha'];
const SKY={fajr:['#4b4fb8','#f3a6b5',.82],dhuhr:['#2f8fdc','#9fd6f7',.18],asr:['#d98a2b','#f5cf86',.42],maghrib:['#a8323a','#f2884a',.9],isha:['#151843','#3a3e8c',1.2]};
// Arabic nouns change with the number: 1, 2, 3 to 10, 11 to 99, and round hundreds. # is the number; *stars* mark the bold part.
const arN=(n,b,f)=>{const v=+toLat(n),h=v%100;return f[v===1?0:v===2?1:h>2&&h<11?2:h>10?3:4].replace('#',n).replace(/\*(.+?)\*/,b?'<b>$1</b>':'$1')};
const arDays=(n,b,two='يومان')=>arN(n,b,['*يوم واحد*',`*${two}*`,'*#* أيام','*#* يومًا','*#* يوم']);
const arPr=(n,b)=>arN(n,b,['*صلاة واحدة*','*صلاتان*','*#* صلوات','*#* صلاة','*#* صلاة']);
// the word beside the big total, where the number is shown on its own
const arLeft=(n,end='')=>(n===2?'متبقية':n%100>2&&n%100<11?'صلوات متبقية':'صلاة متبقية')+end;
// the same for fasting days
const T={
en:{title:'Qadaa Prayer Tracker',tag:'Make up what was missed, one prayer at a time.',totalLbl:'Prayers left to make up',loading:'Loading your saved counts…',offline:"Couldn't connect to the database. Check your connection and reload.",gateH:'Keep your counts on all your devices',gateP:'Right now your counts are saved in this browser only. Sign in with Google to also keep them in your own Google Drive, so you see the same numbers on any phone or computer. This is optional. The site can only see its own hidden file in your Drive, nothing else.',reH:'Reconnect Google Drive',reP:'Your Google sign-in has expired. Your counts are safe on this device. Sign in again to sync them.',notNow:'Not now',signInShort:'Sign in',synced:'Saved to Google Drive',syncing:'Syncing…',syncErr:'Not synced. Will retry.',signedOutMsg:'Signed out. Your counts stay on this device.',chooseH:'Which counts should we keep?',chooseP:'Your Google Drive and this device have different counts. Pick one; the other is replaced.',useDrive:n=>`Use the counts in Google Drive`,useLocal:n=>`Use the counts on this device`,totalOf:n=>`${n} prayers left in total`,privacy:'Privacy policy',terms:'Terms of use',or:'or use an email and password',emailLbl:'Email',pwLbl:'Password (6+ characters)',signInBtn:'Sign in',signUpBtn:'Create account',forgot:'Forgot password?',eNeed:'Enter your email and a password of at least 6 characters.',eNeedEmail:'Enter your email first, then press Forgot password.',eBad:'Wrong email or password. New here? Press Create account.',eUsed:'This email already has an account. Press Sign in instead.',eWeak:'The password needs at least 6 characters.',eInvalid:'That email address doesn’t look right.',eMany:'Too many tries. Wait a minute and try again.',eReset:'If that email has an account, a reset link is on its way. Check your inbox and spam.',eOther:'Something went wrong. Try again.',signIn:'Sign in with Google',signOut:'Sign out',signErr:"Sign-in didn't finish. Try again.",setupH:'Set your missed prayers',setupP:'Enter a number of days to set all five prayers to it, then adjust any single prayer with Edit. You can also skip this and set each prayer below.',daysPh:'Days missed',setAll:'Set all five',years:'Convert years → days',howH:'How it works',setBtn:'Set counts',close:'Close',mDays:'By time',mTotal:'By total',mEach:'Each prayer',daysLbl:'Days',monthsLbl:'Months',calLbl:'Calendar',calBtn:'Calendar: Mark past days',calBtnW:'Add past days',allBtnW:'Prayed one of each',calPrev:'Previous month',calNext:'Next month',calHint:'Tap a day to mark the goal above as done for that day. Tap a green day again to undo it.',todayWord:'Today',dayQ:'How many qadaa of each prayer did you pray?',daySet:(d,n)=>`${d}: ${n} of each prayer logged`,calReset:'Clear all days',calResetQ:'Clear all days?',calResetP:'This removes every marked day from the calendar and adds those qadaa prayers back to your counts.',calResetYes:'Yes, clear',calCleared:'All days cleared. Counts restored.',calSum:n=>`Goal done on <b>${n}</b> ${n==='1'?'day':'days'} this month`,dayMarked:(d,n)=>`${d} marked: ${n} of each prayer made up`,dayUnmarked:d=>`${d} unmarked. Counts restored.`,calNoteG:'Solar year: 365 days',calNoteH:'Lunar (Islamic) year: 354 days',calG:'Gregorian',calH:'Hijri',daysSum:(d,e,t)=>`${d} days = <b>${e}</b> of each prayer · <b>${t}</b> prayers in total`,yearsLbl:'Years',daysHint:'How long did you miss prayers? Fill in any boxes you know; empty ones count as 0. The five prayers below fill in for you.',ylLbl:'Year length',ylG:'365 days (Gregorian)',ylH:'354 days (Hijri)',eachHint:'Prayers left for each one. You can change any of them.',eachSum:n=>`<b>${n}</b> prayers in total`,totLbl:'Total prayers left',totHint:'The total is split evenly over the five prayers. Any remainder goes to Fajr first, then Dhuhr, and so on.',saveCounts:'Save counts',how1:'Each of the five daily prayers has its own counter. When you pray an extra prayer to make up a missed one, press “Prayed a qadaa” on that prayer and its count goes down by one. If you miss another, press “+1 missed”. Tap any number to type a new value. Use − and + beside “made up so far” to correct that tally.',how3:'Set a daily goal of 1 or 2. When you finish it, press the goal button and every prayer goes down by that number. “Prayed one qadaa of all 5” lowers all five prayers by one. Each “Prayed a qadaa” on a single prayer also counts toward today’s goal, and taking one back removes it.',how4:'Fasting has its own page and its own counter. Set the days you owe from each Ramadan, then press “I fasted a qadaa today”, or tap an earlier day in the calendar. The oldest Ramadan is counted first. Ramadan, both Eids and the three days after Eid al-Adha are closed for make-up fasts. Dates follow the Umm al-Qura calendar, so they can be a day off from your country’s.',how2:'Your counts are always saved in this browser. If you sign in with Google, they are also saved in a hidden app folder in your own Google Drive, so they match on your phone and computer. They are never stored on our side.',undo:'Undo',menu:'Menu',clearBtn:'Clear',clrSetQ:'Clear all counts?',clrSetP:'This empties the years, months, days and the five prayer boxes, and sets every prayer’s count to 0.',clrSetDone:'Counts cleared',clrCalcQ:'Clear all periods?',clrCalcP:'This removes every period from the calculator.',clrYes:'Yes, clear',calcBtn:'Calculator',calcH:'Calculate your missed prayers',calcHint:'Add each period you weren’t praying. The first and last days count, and overlapping days count once.',periodN:n=>`Period ${n}`,ovRow:(d,ns)=>`${d} ${d==='1'?'day overlaps':'days overlap'} with ${ns.length>1?'periods '+ns.slice(0,-1).join(', ')+' and '+ns.at(-1):'period '+ns[0]}`,calcBrk:(parts,sum)=>`${parts} = <b>${sum}</b> days`,calcOv:d=>`− <b>${d}</b> overlapping ${d==='1'?'day':'days'}, counted once`,fromLbl:'From',toLbl:'To',tillToday:'Until today',addRange:'+ Add another period',rmRange:'Remove this period',clrRange:'Clear',calcUse:'Use these counts',calcBad:'Pick both dates',calcBack:'End is before start',dayN:n=>`${n} ${n==='1'?'day':'days'}`,calcSum:(d,t)=>`<b>${d}</b> days missed = <b>${d}</b> of each prayer · <b>${t}</b> prayers in total`,calcNone:'Pick the dates of a period to see the result.',calcSaved:n=>`Counts set: ${n} of each prayer`,pickDate:'Pick a date',prevM:'Previous month',nextM:'Next month',monthLbl:'Month',yearLbl:'Year',
 fTab:'Fasting',fTitle:'Qadaa Fasting',fTag:'Make up what was missed, one day at a time.',viewLbl:'Prayers or fasting',fNext:'Next Ramadan',fNow:'Ramadan is here',fRamN:y=>`Ramadan ${y}`,fDayN:n=>`Day ${n}`,fAH:y=>`${y} AH`,fIn:n=>n==='1'?'in about 1 day':`in about ${n} days`,fUnit:n=>n===1?'Fasting day':'Fasting days',fToMake:n=>'left to make up',fMade:'made up',fOf:(d,n)=>`<b>${d}</b> of ${n} days made up`,fGoal:'Weekly goal',fWeekU:'days a week ·',fMonth:n=>n==='1'?'1 day fasted':`${n} days fasted`,fEach:'Left from each Ramadan',fLeftIn:n=>`${n} left`,fDoneIn:'Done',
 fPaceOk:g=>`At ${g} ${g==='1'?'day':'days'} a week, you finish before Ramadan.`,fPaceNo:(g,n)=>`At ${g} ${g==='1'?'day':'days'} a week, ${n} ${n==='1'?'day':'days'} will be left when Ramadan starts.`,fAll:'You have made up all your days.',fAllShort:'All days made up',fBtn:'I fasted a qadaa today',fTodayDone:'Today’s fast is logged',fNoToday:'No qadaa fasting today',fMiss:'+1 missed',fSetB:'Set days',fResetB:'Reset days',
 fRam:'It’s Ramadan. Make-up fasts can start after Eid.',fFitr:'Eid al-Fitr: fasting isn’t allowed on this day.',fAdha:'Eid al-Adha: fasting isn’t allowed on this day.',fTash:'Days of Tashreeq, after Eid al-Adha: fasting isn’t allowed.',
 fSetH:'How many days do you owe?',fSetP:'Enter the days you still have to make up from each Ramadan.',fSetT:'Enter all the days you still have to make up. They go to the latest Ramadan first, up to 30 days each.',fDayW:n=>n===1?'day':'days',fTotal:'Total days',fSum:'Total:',fMore:'+ Add another Ramadan',fSaveB:'Save days',fByTot:'Total days',fByRam:'Per Ramadan',fModeL:'How to count',fRm:n=>`Remove ${n}`,fClrQ:'Clear the days you owe?',fClrP:'This sets the days left to 0. The days you already made up stay in the calendar.',fClrDone:'Fasting days cleared',fFin:n=>`${n} is complete`,fFinAll:'All your fasting days are made up',fSetDone:'Fasting days saved',fResetQ:'Reset fasting days?',fResetP:'This sets your fasting days to 0 and clears the days marked in the fasting calendar. Your prayers don’t change.',fResetDone:'Fasting days reset to 0',fTotOf:n=>`${n} fasting ${n==='1'?'day':'days'} left`,
 fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha',alt:{fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'},
 tabHome:'Home',tabPrayers:'Prayers',calcTab:'Calculator',tabPast:'Past days',phNext:'Next prayer',phIn:d=>`in ${d}`,phLeft:'prayers left',phPct:n=>`${n}% made up`,phToday:'Today’s qadaa',phGoalLbl:'Daily goal',phOf:(x,y)=>`${x} of ${y} done`,phMark:'Complete today’s goal',phRest:n=>n===1?'Mark the last one done':`Mark the other ${fmt(n)} done`,phDone:'Today’s goal is done',phTick:p=>`Log one ${p} qadaa`,phUntick:p=>`Undo today’s ${p}`,phBack:p=>`${p}: today’s qadaa undone`,phPick:'Pick your city to see the next prayer',
 pray:'Prayed a qadaa',miss:'+1 missed',edit:'Edit',goalLbl:'Daily qadaa goal',goalUnit:'qadaa of each prayer a day,',goalNote:'on top of your regular five',goalBtn:n=>`Complete today’s goal`,goalHint:n=>`Takes ${n} off each prayer`,goalProgress:(x,y)=>`${x} of ${y} qadaa prayed today · tap to finish the rest`,goalDone:'Today’s qadaa goal is done',startH:'Start with your missed prayers',startP:'Enter your counts if you know them, or work them out from dates.',startCalc:'Use the calculator',leaveQ:'Leave without saving?',leaveP:'The counts you typed will be lost.',leaveYes:'Leave',leaveNo:'Keep editing',goalMarked:n=>`Today’s goal logged: ${n} of each prayer`,allBtn:'Prayed one qadaa of all 5',allDone:'One qadaa of each prayer logged',goalSet:n=>`Daily goal set to ${n}`,dPlus:p=>`Add one made-up ${p}`,dMinus:p=>`Remove one made-up ${p}`,dAdded:p=>`${p}: made up +1`,dRemoved:p=>`${p}: made up −1`,resetBtn:'Reset counts',resetQ:'Reset all counts?',resetP:'This sets every prayer\'s “left” and “made up” numbers to 0 and clears the marked days in the calendar.',resetYes:'Yes, reset',resetDone:'All counts reset to 0',save:'Save',cancel:'Cancel',madeUp:n=>`<b class="hl">${n}</b> made up so far`,left:'left',
 meta:(d,w)=>`Made up so far: ${d}. At 5 a day (one of each), about ${w} days to finish.`,metaDone:d=>`All caught up. ${d} prayers made up in total.`,
 saved:'Saved',saving:'Saving…',err:"Couldn't save. Check your connection and try again.",prayed:p=>`${p}: one qadaa logged`,missed:p=>`${p}: one missed added`,set:p=>`${p} updated`,setAllDone:'All five prayers set',
 yearsQ:'Years to convert',lang:'العربية',ptH:'Prayer times',sunrise:'Sunrise',nextIn:(p,d)=>`<i class="nl">Next:</i> <b>${p}</b> in ${d}`,hm:(h,m)=>h?`${fmt(h)} h ${fmt(m)} min`:`${fmt(m)} min`,locH:'Prayer times location',locHint:'Choose your country and city. Each prayer card shows its time for that place.',countryLbl:'Country',cityLbl:'City',searchPh:'Search…',pickCountry:'Choose a country',pickCity:'Choose a city',pickCity2:'Pick your city',noMatch:'No matches',useTyped:q=>`Use “${q}”`,nextTag:'Next',locErr:'Couldn’t get your location. Type your city instead.',cityErr:'Couldn’t find that place. Try “City, Country”.',timesErr:'Couldn’t load prayer times. Check your connection.',locating:'Finding prayer times…',locChange:n=>`📍 ${n} · Change`,myLoc:'My location',ptSrc:m=>`Calculation: ${m} · from aladhan.com`,thAuto:'Auto',thLight:'Light',thDark:'Dark',thAria:n=>`Theme: ${n}. Tap to change`,editLbl:p=>`New count for ${p}`,days:'days'},
ar:{title:'متابعة قضاء الصلوات',tag:'اقضِ ما فاتك، صلاةً بعد صلاة.',totalLbl:'صلاة متبقية للقضاء',loading:'جارٍ تحميل عددك المحفوظ…',offline:'تعذّر الاتصال بقاعدة البيانات. تحقق من الاتصال وأعد تحميل الصفحة.',gateH:'احتفظ بعددك على كل أجهزتك',gateP:'عددك محفوظ الآن في هذا المتصفح فقط. سجّل الدخول بحساب Google لحفظه أيضًا في Google Drive الخاص بك، فيظهر العدد نفسه على أي هاتف أو حاسوب. هذا اختياري. لا يرى الموقع من Drive إلا ملفه المخفي الخاص به.',reH:'أعد ربط Google Drive',reP:'انتهت صلاحية تسجيل الدخول. عددك محفوظ على هذا الجهاز. سجّل الدخول مرة أخرى للمزامنة.',notNow:'ليس الآن',signInShort:'تسجيل الدخول',synced:'محفوظ في Google Drive',syncing:'تجري المزامنة…',syncErr:'لم تتم المزامنة. ستُعاد المحاولة.',signedOutMsg:'تم تسجيل الخروج. يبقى عددك على هذا الجهاز.',chooseH:'أي عدد نحتفظ به؟',chooseP:'العدد في Google Drive يختلف عن العدد على هذا الجهاز. اختر أحدهما ليحلّ محل الآخر.',useDrive:n=>`استخدم العدد المحفوظ في Google Drive`,useLocal:n=>`استخدم العدد على هذا الجهاز`,totalOf:n=>`${arN(n,0,['صلاة واحدة متبقية','صلاتان متبقيتان','# صلوات متبقية','# صلاة متبقية','# صلاة متبقية'])} إجمالًا`,privacy:'سياسة الخصوصية',terms:'شروط الاستخدام',or:'أو استخدم بريدًا إلكترونيًا وكلمة مرور',emailLbl:'البريد الإلكتروني',pwLbl:'كلمة المرور (٦ أحرف على الأقل)',signInBtn:'تسجيل الدخول',signUpBtn:'إنشاء حساب',forgot:'نسيت كلمة المرور؟',eNeed:'أدخل بريدك الإلكتروني وكلمة مرور من ٦ أحرف على الأقل.',eNeedEmail:'أدخل بريدك الإلكتروني أولًا ثم اضغط نسيت كلمة المرور.',eBad:'البريد أو كلمة المرور غير صحيحة. جديد هنا؟ اضغط إنشاء حساب.',eUsed:'هذا البريد له حساب بالفعل. اضغط تسجيل الدخول.',eWeak:'كلمة المرور يجب أن تكون ٦ أحرف على الأقل.',eInvalid:'عنوان البريد غير صحيح.',eMany:'محاولات كثيرة. انتظر دقيقة ثم حاول مرة أخرى.',eReset:'إن كان لهذا البريد حساب فسيصلك رابط لإعادة تعيين كلمة المرور. راجع البريد الوارد والمزعج.',eOther:'حدث خطأ. حاول مرة أخرى.',signIn:'تسجيل الدخول بحساب Google',signOut:'تسجيل الخروج',signErr:'لم يكتمل تسجيل الدخول. حاول مرة أخرى.',setupH:'اضبط صلواتك الفائتة',setupP:'أدخل عدد الأيام لضبط الصلوات الخمس عليه، ثم عدّل أي صلاة بزر تعديل. ويمكنك تخطي ذلك وضبط كل صلاة في الأسفل.',daysPh:'عدد الأيام',setAll:'اضبط الخمس',years:'تحويل السنين إلى أيام',howH:'طريقة الاستخدام',setBtn:'ضبط العدد',close:'إغلاق',mDays:'بالمدة',mTotal:'بالإجمالي',mEach:'كل صلاة',daysLbl:'أيام',monthsLbl:'شهور',calLbl:'التقويم',calBtn:'التقويم: سجّل أيامًا سابقة',calBtnW:'أضف أيامًا سابقة',allBtnW:'صلّيت واحدة من كل صلاة',calPrev:'الشهر السابق',calNext:'الشهر التالي',calHint:'اضغط على يوم لتسجيل الهدف المختار أعلاه لذلك اليوم. اضغط على اليوم الأخضر مرة أخرى للتراجع.',todayWord:'اليوم',dayQ:'كم صلاة قضاء صلّيت من كل صلاة؟',daySet:(d,n)=>`${d}: سُجّلت ${n} من كل صلاة`,calReset:'مسح كل الأيام',calResetQ:'مسح كل الأيام؟',calResetP:'سيُزال كل يوم مُسجّل من التقويم، وتُعاد صلوات القضاء تلك إلى عددك.',calResetYes:'نعم، امسح',calCleared:'مُسحت كل الأيام وعاد العدد كما كان.',calSum:n=>`أُنجز الهدف في ${arDays(n,1,'يومين')} هذا الشهر`,dayMarked:(d,n)=>`سُجّل ${d}: قُضيت ${n} من كل صلاة`,dayUnmarked:d=>`أُلغي تسجيل ${d} وعاد العدد كما كان.`,calNoteG:'السنة الشمسية: ٣٦٥ يومًا',calNoteH:'السنة القمرية (الهجرية): ٣٥٤ يومًا',calG:'ميلادي',calH:'هجري',daysSum:(d,e,t)=>`${arDays(d)} = <b>${e}</b> من كل صلاة · ${arPr(t,1)} إجمالًا`,yearsLbl:'سنوات',daysHint:'ما المدة التي فاتتك فيها الصلوات؟ املأ ما تعرفه من الخانات، والفارغة تُحسب صفرًا. وتُملأ خانات الصلوات الخمس في الأسفل تلقائيًا.',ylLbl:'طول السنة',ylG:'٣٦٥ يومًا (ميلادية)',ylH:'٣٥٤ يومًا (هجرية)',eachHint:'الصلوات المتبقية لكل صلاة، ويمكنك تعديل أيٍّ منها.',eachSum:n=>`${arPr(n,1)} إجمالًا`,totLbl:'إجمالي الصلوات المتبقية',totHint:'يُقسَّم الإجمالي بالتساوي على الصلوات الخمس، والباقي يُضاف للفجر أولًا ثم الظهر وهكذا.',saveCounts:'حفظ العدد',how1:'لكل صلاة من الصلوات الخمس عدّاد مستقل. عندما تصلي صلاة زائدة قضاءً لفائتة، اضغط «صلّيت قضاء» على تلك الصلاة فينقص عددها واحدًا. وإن فاتتك صلاة جديدة اضغط «+١ فائتة». اضغط على أي رقم لكتابة قيمة جديدة. استخدم − و+ بجانب «قضيت حتى الآن» لتصحيح العدد.',how3:'اختر هدفًا يوميًا: ١ أو ٢. عندما تتمّه اضغط زر الهدف فينقص عدد كل صلاة بمقدار الهدف. وزر «صلّيت قضاء الصلوات الخمس» يُنقص عدد كل صلاة واحدًا. وكل ضغطة على «صلّيت قضاء» في صلاة واحدة تُحسب من هدف اليوم، والتراجع عنها يلغي احتسابها.',how4:'للصيام صفحة مستقلة وعدّاد مستقل. اضبط الأيام المتبقية عليك من كل رمضان، ثم اضغط «صمتُ اليوم قضاءً»، أو اضغط على يوم سابق في التقويم. يُحسب القضاء من أقدم رمضان أولًا. ولا يُسجَّل القضاء في رمضان ولا في العيدين ولا في أيام التشريق. تعتمد التواريخ على تقويم أم القرى، وقد تختلف يومًا عن بلدك.',how2:'يُحفظ عددك دائمًا في هذا المتصفح. وإذا سجّلت الدخول بحساب Google يُحفظ أيضًا في مجلد تطبيق مخفي داخل Google Drive الخاص بك، فيتطابق على هاتفك وحاسوبك. لا نحفظه عندنا أبدًا.',undo:'تراجع',menu:'القائمة',clearBtn:'مسح',clrSetQ:'مسح كل العدد؟',clrSetP:'سيتم تفريغ خانات السنوات والشهور والأيام والصلوات الخمس، وضبط عدد كل صلاة على صفر.',clrSetDone:'تم مسح العدد',clrCalcQ:'مسح كل الفترات؟',clrCalcP:'سيتم حذف كل الفترات من الحاسبة.',clrYes:'نعم، امسح',calcBtn:'حاسبة الفوائت',calcH:'احسب صلواتك الفائتة',calcHint:'أضف كل فترة لم تكن تصلي فيها. يُحسب أول يوم وآخر يوم، والأيام المتداخلة تُحسب مرة واحدة.',periodN:n=>`الفترة ${n}`,ovRow:(d,ns)=>`${arN(d,0,['يوم واحد متداخل','يومان متداخلان','# أيام متداخلة','# يومًا متداخلًا','# يوم متداخل'])} مع ${ns.length>1?(ns.length>2?'الفترات ':'الفترتين ')+ns.slice(0,-1).join('، ')+' و'+ns.at(-1):'الفترة '+ns[0]}`,calcBrk:(parts,sum)=>`${parts} = ${arDays(sum,1)}`,calcOv:d=>`− ${arN(d,1,['*يوم واحد* متداخل، يُحسب','*يومان* متداخلان، يُحسبان','*#* أيام متداخلة، تُحسب','*#* يومًا متداخلًا، تُحسب','*#* يوم متداخل، تُحسب'])} مرة واحدة`,fromLbl:'من',toLbl:'إلى',tillToday:'حتى اليوم',addRange:'+ أضف فترة أخرى',rmRange:'احذف هذه الفترة',clrRange:'مسح',calcUse:'استخدم هذا العدد',calcBad:'اختر التاريخين',calcBack:'النهاية قبل البداية',dayN:n=>arDays(n),calcSum:(d,t)=>`${arN(d,1,['*يوم واحد* فائت','*يومان* فائتان','*#* أيام فائتة','*#* يومًا فائتًا','*#* يوم فائت'])} = <b>${d}</b> من كل صلاة · ${arPr(t,1)} إجمالًا`,calcNone:'اختر تاريخَي فترة لترى النتيجة.',calcSaved:n=>`تم ضبط العدد: ${n} من كل صلاة`,pickDate:'اختر التاريخ',prevM:'الشهر السابق',nextM:'الشهر التالي',monthLbl:'الشهر',yearLbl:'السنة',
 fTab:'الصيام',fTitle:'قضاء الصيام',fTag:'اقضِ ما فاتك، يومًا بعد يوم.',viewLbl:'الصلوات أو الصيام',fNext:'رمضان القادم',fNow:'نحن في رمضان',fRamN:y=>`رمضان ${y}`,fDayN:n=>`اليوم ${n}`,fAH:y=>`${y} هـ`,fIn:n=>`بعد نحو ${arDays(n,0,'يومين')}`,fUnit:n=>n%100>2&&n%100<11?'أيام صيام':'يوم صيام',fToMake:n=>n%100>2&&n%100<11?'متبقية للقضاء':'متبقٍ للقضاء',fMade:'تم قضاؤه',fOf:(d,n)=>`قُضي <b>${d}</b> من ${n}`,fGoal:'الهدف الأسبوعي',fWeekU:'أيام في الأسبوع ·',fMonth:n=>+toLat(n)?`صيام ${arDays(n,0,'يومين')}`:'لا أيام صيام بعد',fEach:'المتبقي من كل رمضان',fLeftIn:n=>`متبقٍ ${n}`,fDoneIn:'تم',
 fPaceOk:g=>`بمعدل ${arDays(g,0,'يومين')} في الأسبوع تُتمّ القضاء قبل رمضان.`,fPaceNo:(g,n)=>`بمعدل ${arDays(g,0,'يومين')} في الأسبوع يتبقى ${arDays(n)} عند دخول رمضان.`,fAll:'أتممت قضاء كل أيامك.',fAllShort:'تم قضاء كل الأيام',fBtn:'صمتُ اليوم قضاءً',fTodayDone:'سُجّل صيام اليوم',fNoToday:'لا صيام قضاء اليوم',fMiss:'+١ يوم فائت',fSetB:'ضبط الأيام',fResetB:'تصفير الأيام',
 fRam:'نحن في رمضان. يبدأ القضاء بعد العيد.',fFitr:'عيد الفطر: لا يجوز صيام هذا اليوم.',fAdha:'عيد الأضحى: لا يجوز صيام هذا اليوم.',fTash:'أيام التشريق: لا يجوز صيامها.',
 fSetH:'كم يومًا عليك؟',fSetP:'أدخل الأيام المتبقية عليك من كل رمضان.',fSetT:'أدخل مجموع الأيام المتبقية عليك. تُحسب على آخر رمضان أولًا، بحد أقصى ٣٠ يومًا لكل رمضان.',fDayW:n=>{const r=n%100;return r>2&&r<11?'أيام':r>10?'يومًا':'يوم'},fTotal:'مجموع الأيام',fSum:'المجموع:',fMore:'+ أضف رمضان آخر',fSaveB:'حفظ الأيام',fByTot:'مجموع الأيام',fByRam:'لكل رمضان',fModeL:'طريقة العدّ',fRm:n=>`حذف ${n}`,fClrQ:'مسح الأيام المتبقية عليك؟',fClrP:'سيُضبط عدد الأيام المتبقية على صفر. وتبقى الأيام التي قضيتها في التقويم.',fClrDone:'تم مسح أيام الصيام',fFin:n=>`أتممت قضاء ${n}`,fFinAll:'أتممت قضاء كل أيام الصيام',fSetDone:'تم حفظ أيام الصيام',fResetQ:'تصفير أيام الصيام؟',fResetP:'سيُضبط عدد أيام الصيام على صفر وتُمسح الأيام المُسجّلة في تقويم الصيام. لن تتغير صلواتك.',fResetDone:'تم تصفير أيام الصيام',fTotOf:n=>`${arDays(n)} صيام للقضاء`,
 fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء',alt:{fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'},
 tabHome:'الرئيسية',tabPrayers:'الصلوات',calcTab:'الحاسبة',tabPast:'أيام سابقة',phNext:'الصلاة القادمة',phIn:d=>`بعد ${d}`,phLeft:'صلاة متبقية',phPct:n=>`قُضي ${n}٪`,phToday:'قضاء اليوم',phGoalLbl:'الهدف اليومي',phOf:(x,y)=>`تم ${x} من ${y}`,phMark:'أكمل هدف اليوم',phRest:n=>`سجّل الباقي (${fmt(n)})`,phDone:'تم هدف اليوم',phTick:p=>`سجّل قضاء ${p}`,phUntick:p=>`تراجع عن قضاء ${p} اليوم`,phBack:p=>`${p}: أُلغي قضاء اليوم`,phPick:'اختر مدينتك لعرض الصلاة القادمة',
 pray:'صلّيت قضاء',miss:'+١ فائتة',edit:'تعديل',goalLbl:'هدف القضاء اليومي',goalUnit:'قضاء من كل صلاة يوميًا،',goalNote:'فوق صلواتك الخمس المعتادة',goalBtn:n=>`أكمل هدف اليوم`,goalHint:n=>`يُنقص ${n} من كل صلاة`,goalProgress:(x,y)=>`صلّيت ${x} من ${y} من قضاء اليوم · اضغط لإكمال الباقي`,goalDone:'تم هدف القضاء اليوم',startH:'ابدأ بصلواتك الفائتة',startP:'أدخل العدد إن كنت تعرفه، أو احسبه من التواريخ.',startCalc:'استخدم الحاسبة',leaveQ:'الخروج دون حفظ؟',leaveP:'ستفقد العدد الذي كتبته.',leaveYes:'خروج',leaveNo:'متابعة التعديل',goalMarked:n=>`سُجّل هدف اليوم: ${n} من كل صلاة`,allBtn:'صلّيت قضاء الصلوات الخمس',allDone:'سُجّلت صلاة قضاء من كل صلاة',goalSet:n=>`الهدف اليومي: ${n}`,dPlus:p=>`إضافة واحدة إلى ما قُضي من ${p}`,dMinus:p=>`حذف واحدة مما قُضي من ${p}`,dAdded:p=>`${p}: تم القضاء +١`,dRemoved:p=>`${p}: تم القضاء −١`,resetBtn:'تصفير العدد',resetQ:'تصفير كل العدد؟',resetP:'سيتم ضبط «المتبقي» و«ما تم قضاؤه» لكل الصلوات على صفر ومسح الأيام المُسجّلة في التقويم.',resetYes:'نعم، صفّر',resetDone:'تم تصفير كل العدد',save:'حفظ',cancel:'إلغاء',madeUp:n=>`قضيت <b class="hl">${n}</b> حتى الآن`,left:'متبقية',
 meta:(d,w)=>`قضيت حتى الآن: ${d}. بمعدل ٥ يوميًا (واحدة من كل صلاة) يتبقى نحو ${arDays(w,0,'يومين')}.`,metaDone:d=>`أتممت القضاء كله. مجموع ما قضيته ${arPr(d)}.`,
 saved:'تم الحفظ',saving:'جارٍ الحفظ…',err:'تعذّر الحفظ. تحقق من الاتصال وحاول مرة أخرى.',prayed:p=>`${p}: سُجّلت صلاة قضاء`,missed:p=>`${p}: أُضيفت فائتة`,set:p=>`تم تحديث ${p}`,setAllDone:'تم ضبط الصلوات الخمس',
 yearsQ:'عدد السنين',lang:'English',ptH:'مواقيت الصلاة',sunrise:'الشروق',nextIn:(p,d)=>`<i class="nl">القادمة:</i> <b>${p}</b> بعد ${d}`,hm:(h,m)=>h?`${fmt(h)} س ${fmt(m)} د`:`${fmt(m)} د`,locH:'موقع مواقيت الصلاة',locHint:'اختر الدولة والمدينة، وستظهر مواقيت الصلاة لذلك المكان على بطاقة كل صلاة.',countryLbl:'الدولة',cityLbl:'المدينة',searchPh:'ابحث…',pickCountry:'اختر الدولة',pickCity:'اختر المدينة',pickCity2:'اختر مدينتك',noMatch:'لا نتائج',useTyped:q=>`استخدم «${q}»`,nextTag:'القادمة',locErr:'تعذّر تحديد موقعك. اكتب اسم مدينتك بدلًا من ذلك.',cityErr:'لم نجد هذا المكان. جرّب «المدينة، الدولة».',timesErr:'تعذّر تحميل مواقيت الصلاة. تحقق من الاتصال.',locating:'جارٍ جلب مواقيت الصلاة…',locChange:n=>`📍 ${n} · تغيير`,myLoc:'موقعي',ptSrc:m=>`طريقة الحساب: ${m} · من aladhan.com`,thAuto:'تلقائي',thLight:'فاتح',thDark:'داكن',thAria:n=>`المظهر: ${n}. اضغط للتغيير`,editLbl:p=>`العدد الجديد لصلاة ${p}`,days:'يوم'}};

let lang='en';
try{lang=localStorage.getItem('qada-lang')||(navigator.language||'').startsWith('ar')&&'ar'||'en'}catch(e){}
const st={};P.forEach(p=>st[p]={remaining:0,done:0});
let settings={goal:1,today:null,days:{}};
let fast={goal:2,list:[],days:{}},view='pray'; // fasting has its own counter; view is the page that is open: pray or fast
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const KEY='qadaa-data',meta={updatedAt:0,owner:''};
let cal='g';try{cal=localStorage.getItem('qadaa-cal')==='h'?'h':'g'}catch(e){}
let loaded=false,col=null,editing=null,undoFn=null,toastT=0,setOpen=null,mode='days',eachVals={};
const q=new Map();
const $=id=>document.getElementById(id);
const mqP=matchMedia('(max-width:620px)');
// Arabic digits in Arabic, with a low comma (,) as the thousands separator instead of the raised Arabic one (٬)
const fmt=n=>Number(n||0).toLocaleString(lang==='ar'?'ar-EG':'en-US').replace(/٬/g,',');
const dig=v=>lang==='ar'?String(v).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(v).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632);
const toLat=v=>String(v??'').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/٫/g,'.').replace(/[٬,\s]/g,'');
const nv=id=>toLat($(id).value);
const L=()=>T[lang];

// what screen readers say for the big total: the number first, then what pressing it does
const totName=n=>$('total').setAttribute('aria-label',`${fmt(n)} ${lang==='ar'?arLeft(n):L().phLeft}. ${L().setBtn}`);
function skySvg(p){
  const [a,b,h]=SKY[p];const night=h>1;const cy=night?28:20+h*70;
  const stars=night?Array.from({length:14},(_,i)=>{let s=(i+3)*7919%997;return `<circle cx="${(s*37)%300}" cy="${(s*13)%80}" r="${i%3?0.8:1.3}" fill="#fff" opacity=".8"/>`}).join(''):'';
  const body=night?`<circle cx="235" cy="${cy}" r="13" fill="#f4f1dc"/><circle cx="241" cy="${cy-4}" r="12" fill="${a}"/>`:`<circle cx="235" cy="${cy}" r="${h>.7?20:15}" fill="#fff6d6" opacity=".95"/><circle cx="235" cy="${cy}" r="${h>.7?30:24}" fill="#fff6d6" opacity=".25"/>`;
  return `<svg viewBox="0 0 300 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g-${p}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="110" fill="url(#g-${p})"/>${stars}${body}<path d="M0 98 Q75 88 150 96 T300 92 V110 H0Z" fill="#000" opacity=".18"/></svg>`;
}

function cardHtml(p){
  const t=L(),s=st[p],dis=!col||!loaded;
  const ed=editing===p;
  const main=ed
   ?`<form class="edit" data-p="${p}"><div class="estg"><button type="button" class="est" data-es="-1" tabindex="-1" aria-hidden="true">−</button><input id="in-${p}" name="in-${p}" type="text" maxlength="7" inputmode="numeric" autocomplete="off" value="${dig(s.remaining)}" aria-label="${t.editLbl(t[p])}"><button type="button" class="est" data-es="1" tabindex="-1" aria-hidden="true">+</button></div><button type="submit" class="savebtn" aria-label="${t.save}" title="${t.save}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>ICON</form>`
   :`<button class="num" id="n-${p}" data-act="edit" data-p="${p}" ${dis?'disabled':''} aria-label="${t[p]} ${fmt(s.remaining)} ${t.left}">${loaded?fmt(s.remaining):'–'}</button>`;
  const icon=`<button type="button" class="iconbtn" data-act="${ed?'cancel':'edit'}" data-p="${p}" ${dis?'disabled':''} aria-label="${ed?t.cancel:t.edit+' '+t[p]}" title="${ed?t.cancel:t.edit}">${ed?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13.6 3.2a2 2 0 0 1 2.8 2.8l-9.2 9.2-3.7.9.9-3.7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'}</button>`;
  const main2=ed?main.replace('ICON',icon):main;
  return `<article class="card c-${p}"><div class="sky">${skySvg(p)}<h2>${t[p]}</h2><small>${t.alt[p]}</small><span class="skt"></span></div><div class="body"><div class="numrow">${ed?main2:main+icon}</div><div class="done"><span>${t.madeUp(fmt(s.done))}</span><span class="adj"><button type="button" class="mini" data-act="dminus" data-p="${p}" ${dis||s.done<=0?'disabled':''} aria-label="${t.dMinus(t[p])}">−</button><button type="button" class="mini" data-act="dplus" data-p="${p}" ${dis||isFresh()?'disabled':''} aria-label="${t.dPlus(t[p])}">+</button></span></div><button class="pray" data-act="pray" data-p="${p}" ${dis||s.remaining<=0?'disabled':''}>${t.pray}</button><button type="button" class="missbtn" data-act="miss" data-p="${p}" ${dis?'disabled':''}>${t.miss}</button></div></article>`;
}

var render=function(){
  const t=L();
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-t]').forEach(el=>{const v=t[el.dataset.t];if(typeof v==='string')el.textContent=v});
  document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t[el.dataset.ph]);
  $('langTxt').textContent=t.lang;$('lang').setAttribute('aria-label',t.lang);$('hdrIn').setAttribute('aria-label',t.signInShort);
  const tot=P.reduce((a,p)=>a+(+st[p].remaining||0),0),done=P.reduce((a,p)=>a+(+st[p].done||0),0);
  $('total').textContent=loaded?fmt(tot):'–';totName(tot);if(lang==='ar')document.querySelector('.total .lbl').textContent=arLeft(tot,' للقضاء');
  $('strip').innerHTML=P.map(p=>`<i style="width:${tot?st[p].remaining/tot*100:0}%;background:linear-gradient(90deg,${SKY[p][0]},${SKY[p][1]})"></i>`).join('');
  $('legend').innerHTML=P.map(p=>`<span style="flex-grow:${tot?(+st[p].remaining||0):1}"><span class="li"><em style="background:linear-gradient(135deg,${SKY[p][0]},${SKY[p][1]})"></em>${t[p]} <b>${loaded?fmt(st[p].remaining):'–'}</b></span></span>`).join('');
  {const ok=loaded&&!!col,g=goalN(),gp=goalProg(),doneToday=gp.done;
   document.querySelectorAll('.seg button[data-goal]').forEach(b=>{b.setAttribute('aria-checked',+b.dataset.goal===g);b.textContent=fmt(+b.dataset.goal);b.disabled=!ok});
   {const gb=$('goalBtn'),[a,b]=doneToday?[t.goalDone,'']:[t.goalBtn(fmt(g)),gp.any?t.goalProgress(fmt(gp.x),fmt(gp.y)):t.goalHint(fmt(g))];gb.innerHTML=`<span class="gi" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="gt"><b>${a}</b><small>${b}</small></span>`;gb.classList.toggle('done',doneToday);gb.setAttribute('aria-disabled',doneToday);gb.disabled=!ok||(!doneToday&&tot===0);
    $('goalProg').textContent=isFresh()?'':' · '+t.phOf(fmt(gp.x),fmt(gp.y))} // once done, the button is a status; Undo takes it back
   $('allBtn').disabled=!ok||tot===0;$('calBtn').disabled=!ok||(tot===0&&done===0);histUi();}
  $('openSet').disabled=$('total').disabled=!(loaded&&col);$('resetBtn').disabled=!(loaded&&col)||(tot===0&&done===0);
  document.querySelectorAll('[data-t-aria]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.tAria]));
  document.querySelectorAll('#cal button,#calcCal button').forEach(b=>b.setAttribute('aria-checked',b.dataset.cal===cal));
  $('calNote').textContent=cal==='h'?t.calNoteH:t.calNoteG;
  {const nz=v=>(v===''||+v===0)?'':dig(v);const ev=P.map(p=>+(eachVals[p]??st[p].remaining)||0);$('eachPane').innerHTML=P.map(p=>`<label><span>${t[p]}</span><input id="e-${p}" name="e-${p}" type="text" maxlength="7" inputmode="numeric" autocomplete="off" placeholder="${dig(0)}" value="${nz(eachVals[p]??st[p].remaining)}"></label>`).join('')}
  ['yy','mm','dd'].forEach(id=>{const i=$(id);i.placeholder=dig(0);if(i.value)i.value=dig(toLat(i.value))});
  preview();
  {const g=$('grid'),tp=document.createElement('template'); // patch cards in place so prayer times and the highlight never flicker
   P.forEach((p,i)=>{tp.innerHTML=cardHtml(p);const nw=tp.content.firstElementChild,old=g.querySelector(':scope>.card.c-'+p);
     if(!old){g.insertBefore(nw,g.children[i]||null);return}
     const ob=old.querySelector('.body'),nb=nw.querySelector('.body');if(ob.innerHTML!==nb.innerHTML)ob.replaceWith(nb);
     ['h2','small'].forEach(q=>{const a=old.querySelector('.sky>'+q),b=nw.querySelector('.sky>'+q);if(a&&b&&a.textContent!==b.textContent)a.textContent=b.textContent})})}
  $('setup').hidden=!setOpen;
  if(calM&&!$('calModal').hidden)drawCal();
  if(editing){const i=$('in-'+editing);if(i){i.focus();i.select()}}
}

// Undo steps of this visit, newest last. Every Undo button takes back the last action, then the one before it.
// They live in memory only, so a reload starts with nothing to undo.
const hist=[],fHist=[]; // fasting has its own steps
const histUi=()=>{document.documentElement.classList.toggle('fresh',isFresh()&&!hist.length);$('phUndo').disabled=$('allUndo').disabled=!(loaded&&col)||!hist.length};
function undoLast(){const f=hist.pop();if(f)hit('undo');editing=null;undoFn=null;$('toast').classList.remove('on');if(f)f();histUi()}
// big: true for changes to all counts at once, false for small confirmations, left out for notices such as a failed sync.
// Only the big ones and the notices show; every change still goes into hist, for the Undo buttons.
function toast(msg,undo,big,steps=hist){
  if(undo){steps.push(undo);if(steps.length>200)steps.shift();if(steps===fHist)document.querySelectorAll('[data-f=undo]').forEach(b=>b.disabled=false)}histUi();
  if(!big&&(undo||big===false)){undoFn=null;$('toast').classList.remove('on');return}
  $('toastMsg').textContent=msg;undoFn=undo||null;$('undo').hidden=!undo;
  {$('toast').classList.remove('on');void $('toast').offsetWidth} // phones: replay the entrance for a new message
  $('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),2000);
}

// A day's record: applied[p] = qadaa of prayer p made up that day; n = full rounds (one of each of the 5).
// A prayer with nothing left to make up doesn't hold a round back.
const anyA=a=>P.some(p=>(+(a||{})[p]||0)>0);
const roundsOf=a=>{const v=P.filter(p=>(+a[p]||0)>0||st[p].remaining>0).map(p=>+a[p]||0);return v.length?Math.min(...v):0};
function mirrorToday(){const td=tdy();td.n=roundsOf(td.applied);const days={...(settings.days||{})};if(anyA(td.applied))days[td.date]={n:td.n,g:goalN(),applied:{...td.applied}};else delete days[td.date];settings={...settings,today:td,days}}
function save(){mirrorToday();persist(true);if(!$('calModal').hidden)drawCal()}

// tdD: +1 when a single "Prayed a qadaa" should count toward today's goal, -1 to take one back.
function change(p,dRem,dDone,msg,tdD){
  const before={...st[p]},sb={...settings};
  st[p]={remaining:Math.max(0,before.remaining+dRem),done:Math.max(0,before.done+dDone)};
  if(tdD){const td=tdy();td.applied[p]=Math.max(0,(+td.applied[p]||0)+tdD);settings={...settings,today:td}}
  save();render();const n=$('n-'+p);if(n)n.classList.add('pop');
  toast(msg,()=>{st[p]=before;settings=sb;save();render();toast(L().saved,null,false)});
}

function saveSettings(){save()}
const tdy=()=>{const t=settings.today;return t&&t.date===todayStr()?{date:t.date,n:+t.n||0,applied:{...(t.applied||{})}}:{date:todayStr(),n:0,applied:{}}};
// nothing to make up and nothing made up yet: a first visit, or right after a reset
const isFresh=()=>P.every(p=>!st[p].remaining&&!st[p].done);
const goalN=()=>settings.goal===2?2:1;
// Today's progress toward the goal, counted per prayer: x of y qadaa prayed (y = 5 × goal).
function goalProg(){const g=goalN(),a=tdy().applied;let x=0;P.forEach(p=>{const v=+a[p]||0;x+=(v===0&&st[p].remaining<=0)?g:Math.min(g,v)});return {x,y:g*5,done:anyA(a)&&roundsOf(a)>=g,any:anyA(a)}}
function rounds(k,msg){
  if(!col||k<=0)return;
  const before={},sb={...settings},td=tdy();
  P.forEach(p=>{before[p]={...st[p]};const d=Math.min(k,st[p].remaining);if(d>0){st[p]={remaining:st[p].remaining-d,done:st[p].done+d};td.applied[p]=(+td.applied[p]||0)+d}});
  settings={...settings,today:td};save();render();
  toast(msg,()=>{P.forEach(p=>st[p]=before[p]);settings=sb;save();render()});
}
$('allBtn').addEventListener('click',()=>{hit('pray_all');rounds(1,L().allDone)});
$('allUndo').addEventListener('click',undoLast);
// arrow keys move between the choices of a switch (1 / 2, Gregorian / Hijri), as keyboard users expect
document.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('.seg [role=radio]');if(!b||!/^Arrow/.test(e.key))return;e.preventDefault();
  const seg=b.closest('.seg'),all=[...seg.querySelectorAll('[role=radio]')],fwd=e.key==='ArrowDown'||e.key===(document.documentElement.dir==='rtl'?'ArrowLeft':'ArrowRight'),n=all[(all.indexOf(b)+(fwd?1:all.length-1))%all.length];n.focus();n.click()});
$('goalBtn').addEventListener('click',()=>{const g=goalN();if(!goalProg().done)setDay(todayStr(),g,{up:true,msg:L().goalMarked(fmt(g))})});
document.querySelectorAll('.seg[data-t-aria=goalLbl]').forEach(sg=>sg.addEventListener('click',e=>{const b=e.target.closest('button[data-goal]');if(!b||!col)return;const g=+b.dataset.goal,g0=goalN();if(g===g0)return;hist.push(()=>{settings={...settings,goal:g0};saveSettings();render()});settings={...settings,goal:g};saveSettings();render();toast(L().goalSet(fmt(g)),null,false)}));

let calM=null,calSel=null;
const ds=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dayRec=k=>{if(k===todayStr()){const td=tdy();return {n:td.n,g:goalN(),applied:td.applied}}const r=(settings.days||{})[k];if(!r)return {n:0,g:goalN(),applied:{}};const a={...(r.applied||{})},n=r.n!=null?+r.n||0:Math.max(1,...Object.values(a).map(Number).filter(x=>!isNaN(x)));return {n,g:+r.g||n,applied:a}};
const dLabel=(k,o)=>new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-US',o).format(new Date(k+'T12:00'));
function drawCal(){
  const t=L(),loc=lang==='ar'?'ar-EG':'en-US',y=calM.getFullYear(),m=calM.getMonth(),today=todayStr();
  $('calH').textContent=new Intl.DateTimeFormat(loc,{month:'long',year:'numeric'}).format(calM);
  const start=lang==='ar'?6:0,first=(new Date(y,m,1).getDay()-start+7)%7,n=new Date(y,m+1,0).getDate();
  const wd=[...Array(7)].map((_,i)=>new Intl.DateTimeFormat(loc,{weekday:'narrow'}).format(new Date(2024,0,7+start+i)));
  let h=wd.map(w=>`<span class="wd" aria-hidden="true">${w}</span>`).join('')+'<span></span>'.repeat(first),cnt=0;
  for(let d=1;d<=n;d++){const k=ds(new Date(y,m,d)),rc=dayRec(k),full=rc.n>0&&rc.n>=rc.g,part=!full&&(rc.n>0||anyA(rc.applied)),fut=k>today;if(full)cnt++;
    h+=`<button type="button" data-day="${k}" class="${full?'on':''}${part?' part':''}${k===today?' now':''}" aria-pressed="${rc.n>0||anyA(rc.applied)}" ${fut||!col?'disabled':''} aria-label="${dLabel(k,{dateStyle:'full'})}">${fmt(d)}${rc.n>1||(part&&rc.n>0)?`<span class="nb">${fmt(rc.n)}</span>`:''}</button>`}
  $('calGrid').innerHTML=h;
  $('calSum').innerHTML=t.calSum(fmt(cnt));
  const now=new Date();$('calNext').disabled=y>now.getFullYear()||(y===now.getFullYear()&&m>=now.getMonth());
  $('calReset').disabled=!col||!Object.keys(settings.days||{}).length;
}
// Set day k to x of each prayer. o.up: only add (never take back extra prayed that day). o.msg: toast text.
function setDay(k,x,o){
  if(!col)return;o=o||{};const t=L(),rc=dayRec(k),before={},sb={...settings},a={...rc.applied};let moved=false;
  P.forEach(p=>{before[p]={...st[p]};const cur=+a[p]||0;
    if(x>cur){const d=Math.min(x-cur,st[p].remaining);if(d>0){st[p]={remaining:st[p].remaining-d,done:st[p].done+d};a[p]=cur+d;moved=true}}
    else if(x<cur&&!o.up){const d=Math.min(cur-x,st[p].done);if(d>0){st[p]={remaining:st[p].remaining+d,done:st[p].done-d};a[p]=cur-d;moved=true}}});
  if(!moved&&(x===rc.n||k===todayStr()))return;
  if(k===todayStr())settings={...settings,today:{date:k,n:0,applied:anyA(a)?a:{}}};
  else{const days={...(settings.days||{})};if(x>0)days[k]={n:x,g:Math.max(goalN(),rc.n>0?rc.g:0)||goalN(),applied:a};else delete days[k];settings={...settings,days}}
  save();render();
  toast(o.msg||(x>0?t.daySet(dLabel(k,{day:'numeric',month:'long'}),fmt(x)):t.dayUnmarked(dLabel(k,{day:'numeric',month:'long'}))),()=>{P.forEach(p=>st[p]=before[p]);settings=sb;save();render()});
}
function clearDays(){
  const before={},sb={...settings},days=settings.days||{},td=tdy(),tot={};
  Object.keys(days).forEach(k=>{const a=k===td.date?td.applied:(days[k].applied||{});P.forEach(p=>tot[p]=(tot[p]||0)+(+a[p]||0))});
  P.forEach(p=>{before[p]={...st[p]};const d=Math.min(tot[p]||0,st[p].done);if(d>0)st[p]={remaining:st[p].remaining+d,done:st[p].done-d}});
  settings={...settings,days:{},today:{date:todayStr(),n:0,applied:{}}};save();render();
  toast(L().calCleared,()=>{P.forEach(p=>st[p]=before[p]);settings=sb;save();render()},true);
}
function openCal(){hit('screen_past');const n=new Date();calM=new Date(n.getFullYear(),n.getMonth(),1);calSel=todayStr();$('calModal').hidden=false;drawCal();$('calClose').focus()}
const closeCal=()=>{$('calModal').hidden=true;$('calBtn').focus()};
$('calBtn').addEventListener('click',openCal);
$('calClose').addEventListener('click',closeCal);
$('calModal').addEventListener('click',e=>{if(e.target.id==='calModal')closeCal()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(!$('crModal').hidden){$('crModal').hidden=true;$('calReset').focus()}else if(!$('calModal').hidden)closeCal()});
$('calPrev').addEventListener('click',()=>{calM=new Date(calM.getFullYear(),calM.getMonth()-1,1);drawCal()});
$('calNext').addEventListener('click',()=>{calM=new Date(calM.getFullYear(),calM.getMonth()+1,1);drawCal()});
$('calGrid').addEventListener('click',e=>{const b=e.target.closest('button[data-day]');if(!b||b.disabled)return;const k=b.dataset.day;{const r=dayRec(k),off=r.n>0||anyA(r.applied);if(!off)hit('day_marked');setDay(k,off?0:goalN())};const nb=$('calGrid').querySelector(`[data-day="${k}"]`);if(nb)nb.focus()});
$('calReset').addEventListener('click',()=>{$('crModal').hidden=false;$('crNo').focus()});
$('crNo').addEventListener('click',()=>{$('crModal').hidden=true;$('calReset').focus()});
$('crModal').addEventListener('click',e=>{if(e.target.id==='crModal')$('crModal').hidden=true});
$('crYes').addEventListener('click',()=>{$('crModal').hidden=true;clearDays();$('calClose').focus()});

$('grid').addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
  const p=b.dataset.p,t=L(),act=b.dataset.act;
  if(act==='pray'&&st[p].remaining>0){hit('pray_one');change(p,-1,1,t.prayed(t[p]),1)}
  else if(act==='miss')change(p,1,0,t.missed(t[p]));
  else if(act==='dplus')change(p,0,1,t.dAdded(t[p]));
  else if(act==='dminus'&&st[p].done>0)change(p,0,-1,t.dRemoved(t[p]),+tdy().applied[p]>0?-1:0);
  else if(act==='edit'){editing=p;render()}
  else if(act==='cancel'){editing=null;render()}
});
$('grid').addEventListener('pointerdown',e=>{const b=e.target.closest('.est');if(!b)return;e.preventDefault();const i=b.parentNode.querySelector('input'),v=parseInt(toLat(i.value),10)||0;i.value=dig(Math.max(0,v+ +b.dataset.es))});
$('grid').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target,p=f.dataset.p,v=parseInt(nv('in-'+p),10);
  editing=null;
  if(!isNaN(v)&&v>=0&&v!==st[p].remaining){const before={...st[p]};st[p]={...before,remaining:v};save(p);render();toast(L().set(L()[p]),()=>{st[p]=before;render();save(p)})}
  else render();
});
$('grid').addEventListener('keydown',e=>{if(e.key==='Escape'&&editing){editing=null;render()}});
/* phones: keep room for the pinned header and the bottom bar */
{const hdr=document.querySelector('header.wrap'),bar=$('phBar'),R=document.documentElement;
 const ro=new ResizeObserver(()=>{R.style.setProperty('--hdrH',hdr.offsetHeight+'px');R.style.setProperty('--botH',bar.offsetHeight+'px')});ro.observe(hdr);ro.observe(bar);}
/* phones: the keyboard's Done key (it closes the keyboard) saves the typed count */
{let skip=0;
 $('grid').addEventListener('pointerdown',e=>{if(e.target.closest('.edit button,.edit~*,[data-act=cancel]')){skip=Date.now()}},true);
 $('grid').addEventListener('focusout',e=>{const i=e.target;if(!mqP.matches||!i.matches||!i.matches('.edit input'))return;const f=i.form;
  setTimeout(()=>{if(Date.now()-skip<600)return;if(f&&f.isConnected&&editing===f.dataset.p&&!f.contains(document.activeElement))f.requestSubmit()},120)});}


function counts(){
  const n=id=>{const v=parseInt(nv(id),10);return isNaN(v)||v<0?null:v};
  const o={};
  {if(P.every(p=>nv('e-'+p)===''))return null;for(const p of P){const v=nv('e-'+p)===''?0:n('e-'+p);if(v===null)return null;o[p]=v}}
  return o;
}
function spanDays(){const v=id=>{const x=nv(id);if(x==='')return 0;const n=parseFloat(x);return isNaN(n)||n<0?NaN:n};if(['yy','mm','dd'].every(id=>nv(id)===''))return null;const y=v('yy'),m=v('mm'),d=v('dd');if([y,m,d].some(isNaN))return null;const Y=cal==='h'?354.367:365.2425;return Math.round(y*Y+m*Y/12+d)}
function preview(){
  const o=counts(),t=L();
  if(loaded){const v=p=>setOpen&&o?o[p]:(+st[p].remaining||0),tot=P.reduce((a,p)=>a+v(p),0);
    $('total').textContent=fmt(tot);totName(tot);if(lang==='ar')document.querySelector('.total .lbl').textContent=arLeft(tot,' للقضاء');
    $('strip').innerHTML=P.map(p=>`<i style="width:${tot?v(p)/tot*100:0}%;background:linear-gradient(90deg,${SKY[p][0]},${SKY[p][1]})"></i>`).join('');
    $('legend').innerHTML=P.map(p=>`<span style="flex-grow:${tot?v(p):1}"><span class="li"><em style="background:linear-gradient(135deg,${SKY[p][0]},${SKY[p][1]})"></em>${t[p]} <b>${fmt(v(p))}</b></span></span>`).join('');}
  const d=spanDays();
  if(d!==null&&o&&P.every(p=>o[p]===d)){$('preview').innerHTML=t.daysSum(fmt(d),fmt(d),fmt(d*5));return}
  $('preview').innerHTML=o?t.eachSum(fmt(P.reduce((a,p)=>a+o[p],0))):'';
}
// same number on all five prayers -> show it as years / months / days too
function toYmd(D){const Y=cal==='h'?354.367:365.2425;let y=Math.floor(D/Y),m=Math.floor((D-y*Y)/(Y/12));if(m>11){m=0;y++}let d=Math.round(D-y*Y-m*Y/12);if(d<0){if(m>0){m--}else{y--;m=11}d=Math.round(D-y*Y-m*Y/12)}while(Math.round(y*Y+m*Y/12+d)>D)d--;while(Math.round(y*Y+m*Y/12+d)<D)d++;return[y,m,d]}
function syncYmd(){const v=P.map(p=>parseInt(toLat($('e-'+p).value),10)||0),same=v.every(x=>x===v[0])&&v[0]>0;const [y,m,d]=same?toYmd(v[0]):['','',''];[['yy',y],['mm',m],['dd',d]].forEach(([id,x])=>$(id).value=same&&x?dig(x):'')}
// − / + beside years, months and days (hold to repeat)
{let hold=0,rep=0;const step=b=>{const i=$(b.dataset.step),v=parseInt(toLat(i.value),10)||0,n=Math.max(0,v+ +b.dataset.d);i.value=n?dig(n):'';i.dispatchEvent(new Event('input',{bubbles:true}))};
 const stop=()=>{clearTimeout(hold);clearInterval(rep)};
 $('setForm').addEventListener('pointerdown',e=>{const b=e.target.closest('.sb');if(!b)return;e.preventDefault();step(b);hold=setTimeout(()=>{rep=setInterval(()=>step(b),80)},450)});
 ['pointerup','pointerleave','pointercancel'].forEach(t=>$('setForm').addEventListener(t,stop));
 $('setForm').addEventListener('click',e=>{if(e.target.closest('.sb'))e.preventDefault()})}
// small confirm pop-up
let qFn=null,qBack=null;
function ask(h,p,yes,fn,back,no='cancel'){const t=L();$('qNo').textContent=t[no];$('qH').textContent=t[h];$('qP').textContent=t[p];$('qYes').textContent=t[yes];qFn=fn;qBack=back;$('qModal').hidden=false;$('qNo').focus()}
const qClose=()=>{$('qModal').hidden=true;qFn=null;if(qBack)qBack.focus({preventScroll:true})};
$('qNo').addEventListener('click',qClose);
$('qModal').addEventListener('click',e=>{if(e.target.id==='qModal')qClose()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('qModal').hidden)qClose()});
$('qYes').addEventListener('click',()=>{const f=qFn;qClose();if(f)f()});
$('setClr').addEventListener('click',e=>ask('clrSetQ','clrSetP','clrYes',()=>{if(!col)return;const sy=scrollY,before={};P.forEach(p=>{before[p]={...st[p]};st[p]={remaining:0,done:st[p].done};save(p)});['yy','mm','dd'].forEach(id=>$(id).value='');eachVals={};P.forEach(p=>eachVals[p]='');render();toTop(sy);toast(L().clrSetDone,()=>{P.forEach(p=>{st[p]=before[p];save(p)});eachVals={};render();syncYmd();preview()},true)},e.currentTarget));
$('calcClr').addEventListener('click',e=>ask('clrCalcQ','clrCalcP','clrYes',()=>{dpClose();ranges=[{f:'',t:'',now:false}];keepRanges();drawRanges()},e.currentTarget));
// no scrolling the page behind any pop-up or the menu
function syncLock(){document.documentElement.classList.toggle('lock',[...document.querySelectorAll('.modal')].some(m=>!m.hidden)||document.documentElement.classList.contains('menu-open'))}
new MutationObserver(syncLock).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
// Tab stays inside an open pop-up or the phone menu instead of moving to the page behind it
document.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const open=[...document.querySelectorAll('.modal')].filter(m=>!m.hidden),box=open.at(-1)||(document.documentElement.classList.contains('menu-open')&&$('acct'));if(!box)return;
  const f=[...box.querySelectorAll('a[href],button,input,select,summary')].filter(x=>!x.disabled&&x.tabIndex>=0&&x.checkVisibility({visibilityProperty:true}));if(!f.length)return;
  const a=document.activeElement,to=!box.contains(a)?f[0]:e.shiftKey&&a===f[0]?f.at(-1):!e.shiftKey&&a===f.at(-1)?f[0]:null;
  if(to){e.preventDefault();to.focus()}
});
// phone menu drawer
function menu(v){const h=document.documentElement;if(v===h.classList.contains('menu-open'))return;h.classList.toggle('menu-open',v);$('menuBack').hidden=!v;$('menuBtn').setAttribute('aria-expanded',v);syncLock();if(v)$('menuClose').focus({preventScroll:true});else $('menuBtn').focus({preventScroll:true})}
$('menuBtn').addEventListener('click',()=>menu(true));
$('menuClose').addEventListener('click',()=>menu(false));
$('menuBack').addEventListener('click',()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('menu-open'))menu(false)});
['locBtn','hdrIn','signout'].forEach(id=>$(id).addEventListener('click',()=>{if(document.documentElement.classList.contains('menu-open')){document.documentElement.classList.remove('menu-open');$('menuBack').hidden=true;$('menuBtn').setAttribute('aria-expanded',false)}},true));
addEventListener('resize',()=>{if(innerWidth>620)menu(false)});
// gentle scroll back to the top after saving or resetting
function toTop(from){const y0=Math.min(from??scrollY,document.documentElement.scrollHeight-innerHeight);if(y0<=0)return;scrollTo(0,y0);if(matchMedia('(prefers-reduced-motion: reduce)').matches){scrollTo(0,0);return}const t0=performance.now(),D=Math.min(1100,500+y0*.4),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;const f=n=>{const p=Math.min(1,(n-t0)/D);scrollTo(0,y0*(1-ease(p)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function fillFromTime(){const d=spanDays();if(d===null)return;P.forEach(p=>{eachVals[p]=d;$('e-'+p).value=d?dig(d):''})}
$('cal').addEventListener('click',e=>{const b=e.target.closest('button[data-cal]');if(!b)return;cal=b.dataset.cal;try{localStorage.setItem('qadaa-cal',cal)}catch(x){}render();fillFromTime();preview()});
$('setForm').addEventListener('focusin',e=>{if(e.target.tagName==='INPUT')setTimeout(()=>{try{e.target.select()}catch(x){}},0)});
$('setForm').addEventListener('input',e=>{
  if(['yy','mm','dd'].includes(e.target.id))fillFromTime();
  else if(e.target.id.startsWith('e-')){eachVals[e.target.id.slice(2)]=toLat(e.target.value);syncYmd()}
  preview();
});
$('setForm').addEventListener('submit',e=>{
  e.preventDefault();const o=counts();if(!o||!col)return;hit('counts_set');
  const before={};P.forEach(p=>{before[p]={...st[p]};st[p]={remaining:o[p],done:st[p].done};save(p)});
  const sy=scrollY;setOpen=false;eachVals={};render();toTop(sy);
  toast(L().setAllDone,()=>{P.forEach(p=>{st[p]=before[p];save(p)});render()},true);
});
const toPanel=id=>{const el=$(id),r=el.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.55)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})};
const openSet=()=>{setOpen=!setOpen;eachVals={};render();if(setOpen){syncYmd();preview();toPanel('setup')}}; // Set counts and the total both open and close the panel
// typed counts that aren't saved yet: ask before closing the panel
const setDirty=()=>setOpen&&P.some(p=>eachVals[p]!==undefined&&(+eachVals[p]||0)!==st[p].remaining);
const leaveSet=(fn,back)=>setDirty()?ask('leaveQ','leaveP','leaveYes',fn,back,'leaveNo'):fn();
$('openSet').addEventListener('click',()=>leaveSet(openSet,$('openSet')));
const closeModal=()=>{$('modal').hidden=true;$('resetBtn').focus()};
$('resetBtn').addEventListener('click',()=>{$('modal').hidden=false;$('mNo').focus()});
$('mNo').addEventListener('click',closeModal);
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').hidden)closeModal()});
$('mYes').addEventListener('click',()=>{
  $('modal').hidden=true;if(!col)return;
  const before={},sb={...settings};P.forEach(p=>{before[p]={...st[p]};st[p]={remaining:0,done:0}});
  settings={...settings,days:{},today:{date:todayStr(),n:0,applied:{}}};save();
  const sy=scrollY;setOpen=false;render();$('openSet').focus({preventScroll:true});toTop(sy);
  toast(L().resetDone,()=>{P.forEach(p=>{st[p]=before[p]});settings=sb;save();render()},true);
});
$('total').addEventListener('click',()=>leaveSet(openSet,$('total')));
$('closeSet').addEventListener('click',()=>leaveSet(()=>{setOpen=false;eachVals={};render();$('openSet').focus({preventScroll:true})},$('closeSet')));

// missed-prayer calculator: date ranges -> days (inclusive, overlaps merged)
let calcOpen=false,ranges=(()=>{try{const r=JSON.parse(localStorage.getItem('qadaa-ranges'));if(Array.isArray(r)&&r.length)return r}catch(e){}return [{f:'',t:'',now:false}]})();
const keepRanges=()=>{try{localStorage.setItem('qadaa-ranges',JSON.stringify(ranges))}catch(e){}};
const dnum=k=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(k||'');return m?Date.UTC(+m[1],+m[2]-1,+m[3])/864e5:null};
const rEnd=r=>r.now?todayStr():r.t;
function calcDays(){const iv=ranges.map(r=>[dnum(r.f),dnum(rEnd(r))]).filter(([a,b])=>a!==null&&b!==null&&b>=a).sort((x,y)=>x[0]-y[0]);let tot=0,cs=null,ce=null;for(const[a,b]of iv){if(ce===null||a>ce+1){if(ce!==null)tot+=ce-cs+1;cs=a;ce=b}else ce=Math.max(ce,b)}if(ce!==null)tot+=ce-cs+1;return iv.length?tot:null}
function drawRanges(){const t=L(),today=todayStr();
  $('ranges').innerHTML=ranges.map((r,i)=>{const d=`<span class="rd" aria-live="polite"></span>`;
    const db=(k,v,dis)=>`<div class="dfield"><span>${k==='f'?t.fromLbl:t.toLbl}</span><button type="button" class="dbtn${v?'':' empty'}" data-k="${k}" aria-haspopup="dialog" aria-expanded="false" ${dis?'disabled':''}>${CALI}<span>${v?dFmt(v):t.pickDate}</span></button></div>`;
    return `<div class="rng" data-i="${i}">${ranges.length>1?`<span class="rnum">${t.periodN(dig(i+1))}</span>`:''}${db('f',r.f)}${db('t',rEnd(r))}<label class="tt"><input type="checkbox" id="now-${i}" name="now-${i}" data-k="now" ${r.now?'checked':''}>${t.tillToday}</label>${d}${ranges.length>1||r.f||r.t||r.now?`<button type="button" class="rm" data-rm="${i}" aria-label="${ranges.length>1?t.rmRange:t.clrRange}" title="${ranges.length>1?t.rmRange:t.clrRange}">×</button>`:''}</div>`}).join('');
  calcResult()}
const CALI='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="4.5" width="14" height="12.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 8.5h14M7 2.8v3.4M13 2.8v3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const dLoc=()=>lang==='ar'?'ar-EG':'en-GB';
const kMs=k=>{const[y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)};
const msK=ms=>new Date(ms).toISOString().slice(0,10);
const isH=()=>cal==='h';
const HL=()=>(lang==='ar'?'ar-EG':'en-GB')+'-u-ca-islamic-umalqura';
const dFmt=k=>new Intl.DateTimeFormat(isH()?HL():dLoc(),{day:'numeric',month:isH()?'long':'short',year:'numeric',timeZone:'UTC'}).formatToParts(kMs(k)).filter(p=>p.type!=='era').map(p=>p.value).join('').trim();
// Hijri (Umm al-Qura) helpers built on Intl: Gregorian key -> [year, month 0-11, day], and the Gregorian days of a Hijri month
const hPF=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'});
const hOf=k=>{const o={};hPF.formatToParts(kMs(k)).forEach(p=>o[p.type]=p.value);return[parseInt(o.year,10),+o.month-1,+o.day]};
const hMc={};
function hMonth(y,m){const id=y+'-'+m;if(hMc[id])return hMc[id];const est=Date.UTC(622,6,16)+((y-1)*354.36667+m*29.5306)*864e5,out=[];for(let i=-25;i<60;i++){const k=msK(est+i*864e5),[a,b]=hOf(k);if(a===y&&b===m)out.push(k);else if(out.length)break}return hMc[id]=out}
const ymOf=k=>{if(isH()){const[y,m]=hOf(k);return[y,m]}const[y,m]=k.split('-').map(Number);return[y,m-1]};
const monthDays=(y,m)=>isH()?hMonth(y,m):[...Array(new Date(y,m+1,0).getDate())].map((_,i)=>kOf(y,m,i+1));
const kOf=(y,m,d)=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
// date picker popover: month and year dropdowns for jumping years back, then a day grid
let dp=null;
function dpClose(back){const el=$('dpop');if(el){if(matchMedia('(prefers-reduced-motion:no-preference)').matches){el.id='';el.classList.add('out');setTimeout(()=>el.remove(),200)}else el.remove()}if(dp&&dp.btn){dp.btn.setAttribute('aria-expanded','false');if(back)dp.btn.focus({preventScroll:true})}dp=null;removeEventListener('scroll',dpPlace,true);removeEventListener('resize',dpPlace)}
function dpPlace(){if(!dp)return;const el=$('dpop'),z=+getComputedStyle(el).zoom||1,r=dp.btn.getBoundingClientRect(),b={top:r.top/z,bottom:r.bottom/z,left:r.left/z,right:r.right/z},w=el.offsetWidth,h=el.offsetHeight,vw=innerWidth/z,vh=innerHeight/z;let top=b.bottom+6;if(top+h>vh-8&&b.top-h-6>8)top=b.top-h-6;let left=lang==='ar'?b.right-w:b.left;left=Math.max(12,Math.min(left,vw-w-12));el.style.top=top+'px';el.style.left=left+'px'}
function dpOpen(btn){const row=btn.closest('.rng'),i=+row.dataset.i,k=btn.dataset.k,r=ranges[i];if(dp&&dp.btn===btn){dpClose(true);return}dpClose();
  const cur=k==='f'?r.f:rEnd(r),other=k==='f'?rEnd(r):r.f,base=cur||other||todayStr(),[y,m]=ymOf(base);
  dp={btn,i,k,y,m,min:k==='t'&&r.f?r.f:'',max:k==='f'&&rEnd(r)&&rEnd(r)<todayStr()?rEnd(r):todayStr()};
  const el=document.createElement('div');el.id='dpop';el.className='dpop';el.setAttribute('role','dialog');el.setAttribute('aria-label',k==='f'?L().fromLbl:L().toLbl);document.body.appendChild(el);
  btn.setAttribute('aria-expanded','true');dpDraw();dpPlace();addEventListener('scroll',dpPlace,true);addEventListener('resize',dpPlace);
  (el.querySelector('.dg [aria-pressed=true]')||el.querySelector('.dg .td')||el.querySelector('select')).focus({preventScroll:true})}
function dpDraw(){const t=L(),el=$('dpop'),r=ranges[dp.i],sel=dp.k==='f'?r.f:rEnd(r),oth=dp.k==='f'?rEnd(r):r.f,today=todayStr(),loc=dLoc();
  const days=monthDays(dp.y,dp.m),n=days.length,ty=ymOf(today)[0],y0=Math.min(isH()?1370:1950,dp.y),start=lang==='ar'?6:0,first=(new Date(kMs(days[0])).getUTCDay()-start+7)%7;
  const mn=isH()?[...Array(12)].map((_,i)=>new Intl.DateTimeFormat(HL(),{month:'long',timeZone:'UTC'}).format(kMs(hMonth(1445,i)[14]))):[...Array(12)].map((_,i)=>new Intl.DateTimeFormat(loc,{month:'long',timeZone:'UTC'}).format(Date.UTC(2020,i,15)));
  const wd=[...Array(7)].map((_,i)=>new Intl.DateTimeFormat(loc,{weekday:'narrow'}).format(new Date(2024,0,7+start+i)));
  const lo=[sel,oth].filter(Boolean).sort()[0],hi=[sel,oth].filter(Boolean).sort()[1];
  const pm=days[0]<=(dp.min||'0000')||(dp.y<=y0&&dp.m===0),nm=days[n-1]>=dp.max;
  let g='';for(let i=0;i<first;i++)g+='<span></span>';
  for(let d=1;d<=n;d++){const k=days[d-1],off=k>dp.max||(dp.min&&k<dp.min),inr=lo&&hi&&k>lo&&k<hi;g+=`<button type="button" data-d="${k}" class="${k===today?'td':''}${inr?' in':''}" aria-pressed="${k===sel}" ${off?'disabled':''} aria-label="${dFmt(k)}">${dig(d)}</button>`}
  const nav=(d,lbl,dis)=>`<button type="button" class="nav" data-nav="${d}" aria-label="${lbl}" ${dis?'disabled':''}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d<0?'M10 3L5 8l5 5':'M6 3l5 5-5 5'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  el.innerHTML=`<div class="dh">${nav(-1,t.prevM,pm)}<select id="dp-month" name="dp-month" data-sel="m" aria-label="${t.monthLbl}">${mn.map((x,i)=>`<option value="${i}" ${i===dp.m?'selected':''}>${x}</option>`).join('')}</select><select id="dp-year" name="dp-year" data-sel="y" aria-label="${t.yearLbl}">${[...Array(ty-y0+1)].map((_,i)=>ty-i).map(y=>`<option value="${y}" ${y===dp.y?'selected':''}>${dig(y)}</option>`).join('')}</select>${nav(1,t.nextM,nm)}</div><div class="dw">${wd.map(x=>`<span>${x}</span>`).join('')}</div><div class="dg">${g}</div><div class="df"><small>${sel?dFmt(sel):''}</small>${today<=dp.max&&!(dp.min&&today<dp.min)?`<button type="button" data-d="${today}">${t.todayWord}</button>`:''}</div>`}
document.addEventListener('click',e=>{if(!dp)return;const el=$('dpop');if(el.contains(e.target)){const nb=e.target.closest('[data-nav]'),db=e.target.closest('[data-d]');
    if(nb&&!nb.disabled){dp.m+=+nb.dataset.nav;if(dp.m<0){dp.m=11;dp.y--}if(dp.m>11){dp.m=0;dp.y++}dpDraw();el.querySelector(`[data-nav="${nb.dataset.nav}"]`)?.focus()}
    else if(db&&!db.disabled){const r=ranges[dp.i],i=dp.i,k=dp.k;r[k]=db.dataset.d;if(k==='t')r.now=db.dataset.d===todayStr();keepRanges();dpClose();drawRanges();$('ranges').querySelector(`.rng[data-i="${i}"] .dbtn[data-k="${k}"]`)?.focus({preventScroll:true})}
    return}
  if(!e.target.closest('.dbtn'))dpClose()},true);
document.addEventListener('change',e=>{if(!dp||!e.target.closest('#dpop'))return;const s=e.target.dataset.sel;if(s==='m')dp.m=+e.target.value;else dp.y=+e.target.value;if(monthDays(dp.y,dp.m)[0]>dp.max){[dp.y,dp.m]=ymOf(dp.max)}dpDraw();$('dpop').querySelector(`[data-sel="${s}"]`).focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dp){e.stopPropagation();dpClose(true)}},true);
const rIv=r=>{const a=dnum(r.f),b=dnum(rEnd(r));return a!==null&&b!==null&&b>=a?[a,b]:null};
function rInfo(r,i){const t=L(),v=rIv(r);if(!r.f&&!rEnd(r))return '';if(!v)return `<em class="bad">${dnum(r.f)===null||dnum(rEnd(r))===null?t.calcBad:t.calcBack}</em>`;
  // days this period shares with the other periods
  const hit=[],ov=[];ranges.forEach((o,j)=>{if(j>=i)return;const w=rIv(o);if(!w)return;const a=Math.max(v[0],w[0]),b=Math.min(v[1],w[1]);if(b>=a){hit.push(dig(j+1));ov.push([a,b])}});
  let od=0;if(ov.length){ov.sort((x,y)=>x[0]-y[0]);let cs=ov[0][0],ce=ov[0][1];for(const[a,b]of ov.slice(1)){if(a>ce+1){od+=ce-cs+1;cs=a;ce=b}else ce=Math.max(ce,b)}od+=ce-cs+1}
  return `<b>${t.dayN(fmt(v[1]-v[0]+1))}</b>${od?`<small class="ovn">${t.ovRow(fmt(od),hit)}</small>`:''}`}
function calcResult(){const t=L(),d=calcDays();$('ranges').querySelectorAll('.rng').forEach(row=>{const i=+row.dataset.i;row.querySelector('.rd').innerHTML=rInfo(ranges[i],i)});
  const vs=ranges.map(rIv).filter(Boolean),sum=vs.reduce((a,v)=>a+v[1]-v[0]+1,0);
  let h=d===null?`<span class="cnone">${t.calcNone}</span>`:'';
  if(d!==null&&vs.length>1){h+=`<span class="cbrk">${t.calcBrk(vs.map(v=>fmt(v[1]-v[0]+1)).join(' + '),fmt(sum))}</span>`;if(sum>d)h+=`<span class="cov">${t.calcOv(fmt(sum-d))}</span>`}
  if(d!==null)h+=`<span class="ctot">${t.calcSum(fmt(d),fmt(d*5))}</span>`;
  $('calcRes').innerHTML=h;$('calcUse').disabled=!d||!(loaded&&col)}
$('ranges').addEventListener('change',e=>{const el=e.target,row=el.closest('.rng');if(!row)return;const r=ranges[+row.dataset.i];if(el.dataset.k==='now'){r.now=el.checked;if(!r.now&&!r.t)r.t=todayStr();keepRanges();drawRanges();$('ranges').querySelector(`.rng[data-i="${row.dataset.i}"] [data-k=now]`)?.focus();return}r[el.dataset.k]=el.value;keepRanges();calcResult()});
$('ranges').addEventListener('click',e=>{const d=e.target.closest('.dbtn');if(d){dpOpen(d);return}const b=e.target.closest('[data-rm]');if(!b)return;dpClose();if(ranges.length>1)ranges.splice(+b.dataset.rm,1);else ranges=[{f:'',t:'',now:false}];keepRanges();drawRanges()});
$('addRng').addEventListener('click',()=>{ranges.push({f:'',t:'',now:false});keepRanges();drawRanges();$('ranges').querySelector('.rng:last-child .dbtn')?.focus()});
const toggleCalc=v=>{calcOpen=v===undefined?!calcOpen:v;dpClose();if(calcOpen){setOpen=false;hit('screen_calc')}render();if(calcOpen)toPanel('calc')};
$('openCalc').addEventListener('click',()=>leaveSet(()=>toggleCalc(),$('openCalc')));
$('calcCal').addEventListener('click',e=>{const b=e.target.closest('button[data-cal]');if(!b||b.dataset.cal===cal)return;dpClose();cal=b.dataset.cal;try{localStorage.setItem('qadaa-cal',cal)}catch(x){}render()});
$('closeCalc').addEventListener('click',()=>{toggleCalc(false);$('openCalc').focus({preventScroll:true})});
$('calcUse').addEventListener('click',()=>{const d=calcDays();if(!d||!col)return;hit('calc_use');dpClose();const before={};P.forEach(p=>{before[p]={...st[p]};st[p]={remaining:d,done:st[p].done};save(p)});const sy=scrollY;calcOpen=false;render();$('openCalc').focus({preventScroll:true});toTop(sy);toast(L().calcSaved(fmt(d)),()=>{P.forEach(p=>{st[p]=before[p];save(p)});render()},true)});
{const _r1=render;render=function(){_r1();$('calc').hidden=!calcOpen;$('openCalc').setAttribute('aria-expanded',calcOpen);if(setOpen)calcOpen=false,$('calc').hidden=true;if(calcOpen)drawRanges()}}

// typed digits follow the page language (Arabic-Indic in Arabic)
document.addEventListener('input',e=>{const i=e.target;if(!i.matches||!i.matches('input[inputmode=numeric]'))return;const v=dig(i.value.replace(/[^0-9٠-٩۰-۹]/g,''));if(v!==i.value){const c=i.selectionStart;i.value=v;try{i.setSelectionRange(c,c)}catch(x){}}},true);
$('undo').addEventListener('click',()=>{const f=undoFn;undoFn=null;if(f)hit('undo');[hist,fHist].forEach(h=>{if(f&&h.at(-1)===f)h.pop()});histUi();$('toast').classList.remove('on');if(f)f()});
$('lang').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';hit('language');try{localStorage.setItem('qada-lang',lang)}catch(e){}render()});

/* ---------- prayer times (aladhan.com), live clock, period background, light/dark ---------- */
var PT=['fajr','sunrise','dhuhr','asr','maghrib','isha'],PK={fajr:'Fajr',sunrise:'Sunrise',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
var loc=null,times=null,locBusy=false,locOpen=false,locErrK='';
try{loc=JSON.parse(localStorage.getItem('qadaa-loc')||'null')}catch(e){}
if(!loc)times=null; // no city picked yet: show no times (the picker starts on Egypt)
try{times=JSON.parse(localStorage.getItem('qadaa-times')||'null')}catch(e){}
const tz=()=>times&&times.tz||undefined;
// Date and minutes-since-midnight now, in the location's time zone.
function nowIn(){const o={hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'};let f;try{f=new Intl.DateTimeFormat('en-CA',{...o,timeZone:tz()})}catch(e){f=new Intl.DateTimeFormat('en-CA',o)}
  const p={};f.formatToParts(simNow()).forEach(x=>p[x.type]=x.value);return {date:`${p.year}-${p.month}-${p.day}`,m:(+p.hour%24)*60+ +p.minute+(+p.second)/60}}
const addDay=(k,n)=>{const d=new Date(k+'T12:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const dmy=k=>k.split('-').reverse().join('-');
const toM=v=>{const m=/(\d+):(\d+)/.exec(v||'');return m?+m[1]*60+ +m[2]:null};
const hhmm=m=>new Intl.DateTimeFormat(lang==='ar'?'ar-EG':'en-US',{hour:'numeric',minute:'2-digit',timeZone:'UTC'}).format(Date.UTC(2000,0,1,Math.floor(m/60),m%60));
const locKey=l=>l?(l.lat!=null?`${(+l.lat).toFixed(2)},${(+l.lng).toFixed(2)}`:l.country?`c:${l.country}/${l.city}`:'a:'+l.address):'';
async function fetchDay(k){
  const u=loc.lat!=null?`https://api.aladhan.com/v1/timings/${dmy(k)}?latitude=${loc.lat}&longitude=${loc.lng}`:loc.country?`https://api.aladhan.com/v1/timingsByCity/${dmy(k)}?city=${encodeURIComponent(loc.city)}&country=${encodeURIComponent(loc.country)}`:`https://api.aladhan.com/v1/timingsByAddress/${dmy(k)}?address=${encodeURIComponent(loc.address)}`;
  const r=await fetch(u);const j=await r.json().catch(()=>null);
  if(!r.ok||!j||j.code!==200||!j.data||!j.data.timings)throw Object.assign(new Error('times'),{bad:r.status>=400&&r.status<500});
  const T0=j.data.timings,o={};PT.forEach(p=>o[p]=toM(T0[PK[p]]));return {t:o,tz:j.data.meta&&j.data.meta.timezone,method:j.data.meta&&j.data.meta.method&&j.data.meta.method.name};
}
async function loadTimes(force){
  if(!loc||locBusy)return;
  const key=locKey(loc);if(!times||times.key!==key)times={key,days:{}};
  const today=nowIn().date,need=[today,addDay(today,1)].filter(k=>force||!times.days[k]);if(!need.length)return;
  locBusy=true;drawTimes();
  try{const got=await Promise.all(need.map(fetchDay));
    got.forEach((d,i)=>{times.days[need[i]]=d.t;if(d.tz)times.tz=d.tz;if(d.method)times.method=d.method});
    // the location's own "today" may differ from this device's: fetch again if so
    const t2=nowIn().date;if(!times.days[t2]&&!force){locBusy=false;return loadTimes(true)}
    Object.keys(times.days).forEach(k=>{if(k<addDay(t2,-1))delete times.days[k]});
    try{localStorage.setItem('qadaa-times',JSON.stringify(times))}catch(e){}
    locErrK='';
  }catch(e){console.warn(e);const named=loc.address||loc.country,bad=e.bad&&named&&!Object.keys(times.days).length;locErrK=bad?'cityErr':'';if(bad){loc=null;times=null;try{localStorage.removeItem('qadaa-loc');localStorage.removeItem('qadaa-times')}catch(x){}locBusy=false;openLoc();return}toast(L().timesErr)}
  locBusy=false;drawTimes();
}
function setLoc(l){loc=l;times=null;try{localStorage.setItem('qadaa-loc',JSON.stringify(l));localStorage.removeItem('qadaa-times')}catch(e){}loadTimes()}
var locOpener=null;
function openLoc(){locOpener=document.activeElement;locOpen=true;if(loc&&loc.country){selC=loc.country;selCity=loc.city}$('locModal').hidden=false;drawTimes();cbC.btn.focus({preventScroll:true})}
function closeLoc(){locOpen=false;locErrK='';$('locModal').hidden=true;drawTimes();const o=locOpener&&document.contains(locOpener)?locOpener:$('locBtn');o.focus({preventScroll:true})}
$('locBtn').addEventListener('click',openLoc);
$('grid').addEventListener('click',e=>{if(e.target.closest('[data-act=pickcity]'))openLoc()});
$('locClose').addEventListener('click',closeLoc);
$('locModal').addEventListener('click',e=>{if(e.target.id==='locModal')closeLoc()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('locModal').hidden)closeLoc()});

/* searchable dropdowns: country, then city (cities.json; any other city can be typed) */
var CITIES=null,selC='EG',selCity='';
const regName=c=>{if(c==='PS')return lang==='ar'?'فلسطين':'Palestine';try{return new Intl.DisplayNames([lang],{type:'region'}).of(c)}catch(e){return c}};
const cityName=c=>lang==='ar'&&c[1]?c[1]:c[0];
const norm=x=>(x||'').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/['’`-]/g,'').replace(/\s+/g,' ').trim();
function loadCities(){if(!CITIES)CITIES=fetch('cities.json').then(r=>r.json()).catch(()=>({}));return CITIES}
function combo(id,o){
  const root=$(id),btn=root.querySelector('.cbbtn'),pop=root.querySelector('.cbpop'),inp=pop.querySelector('input'),ul=pop.querySelector('ul');let items=[],act=0;
  const c={btn,open:false};
  ul.id=id+'-list';btn.setAttribute('aria-controls',ul.id);inp.setAttribute('aria-controls',ul.id);
  function list(){const q=norm(inp.value);items=o.items().filter(i=>!q||i.s.includes(q));
    if(q&&o.free&&!items.length)items.push({v:inp.value.trim(),label:L().useTyped(inp.value.trim()),free:true});
    act=Math.max(0,Math.min(act,items.length-1));
    ul.innerHTML=items.length?items.map((i,k)=>`<li role="option" id="${id}-o${k}" data-k="${k}" aria-selected="${i.v===o.sel()}" class="${k===act?'act':''}">${esc(i.label)}${i.sub?`<small>${esc(i.sub)}</small>`:''}</li>`).join(''):`<li class="none">${L().noMatch}</li>`;
    if(items.length)inp.setAttribute('aria-activedescendant',`${id}-o${act}`);
    const a=ul.querySelector('.act');if(a)a.scrollIntoView({block:'nearest'})}
  function show(v){c.open=v;pop.hidden=!v;btn.setAttribute('aria-expanded',v);if(v){inp.value='';act=Math.max(0,o.items().findIndex(i=>i.v===o.sel()));list()}} // the search box is never selected by itself, so no keyboard opens until it's tapped
  function pick(k){const i=items[k];if(!i)return;show(false);o.pick(i.v,i.free);}
  btn.addEventListener('click',()=>show(!c.open));
  btn.addEventListener('keydown',e=>{if(e.key==='Escape'&&c.open){e.stopPropagation();show(false)}else if(e.key==='ArrowDown'){e.preventDefault();if(!c.open)show(true);inp.focus()}});
  inp.addEventListener('input',()=>{act=0;list()});
  inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){act=Math.min(items.length-1,act+1);list();e.preventDefault()}else if(e.key==='ArrowUp'){act=Math.max(0,act-1);list();e.preventDefault()}else if(e.key==='Enter'){e.preventDefault();pick(act)}else if(e.key==='Escape'){e.stopPropagation();show(false);btn.focus()}else if(e.key==='Tab')show(false)});
  ul.addEventListener('mousedown',e=>e.preventDefault());
  ul.addEventListener('click',e=>{const li=e.target.closest('li[data-k]');if(li)pick(+li.dataset.k)});
  document.addEventListener('click',e=>{if(c.open&&!root.contains(e.target))show(false)});
  c.show=show;c.label=()=>{const v=o.sel(),it=v&&o.items().find(i=>i.v===v),el=btn.querySelector('.cbv');el.textContent=it?it.label:v||o.ph();el.classList.toggle('ph',!v)};
  return c;
}
const cbC=combo('cbCountry',{
  items:()=>Object.keys(window.__cities||{}).map(k=>{const n=regName(k);return {v:k,label:n,s:norm(`${n} ${enReg(k)} ${k}`)}}).sort((a,b)=>a.label.localeCompare(b.label,lang)),
  sel:()=>selC,ph:()=>L().pickCountry,
  pick:v=>{if(v!==selC){selC=v;selCity=''}cbC.label();cbT.label();cbT.btn.disabled=false;setTimeout(()=>{cbT.btn.focus({preventScroll:true});cbT.show(true)})}});
const enReg=c=>{try{return new Intl.DisplayNames(['en'],{type:'region'}).of(c)}catch(e){return c}};
const cbT=combo('cbCity',{
  items:()=>((window.__cities||{})[selC]||[]).map(c=>({v:c[0],label:cityName(c),sub:lang==='ar'&&c[1]?c[0]:'',s:norm(c.join(' '))})),
  sel:()=>selCity,ph:()=>L().pickCity,free:true,
  pick:v=>{selCity=v;hit('city_picked');cbT.label();locErrK='';setLoc({country:selC,city:v});closeLoc()}});
loadCities().then(j=>{window.__cities=j||{};
  if(loc&&loc.country){selC=loc.country;selCity=loc.city}
  drawTimes()});
/* ---------- test mode (dev copy only): jump the clock to any prayer. Only the clock is simulated; counts are untouched. ---------- */
// on in the dev copy (dev.qadaa-prayer-tracker.pages.dev) and when testing locally; never on the live site
var TEST={on:/^dev\./.test(location.hostname)||location.hostname==='localhost'||location.protocol==='file:',off:0};
const DEMO={fajr:5*60+10,sunrise:6*60+40,dhuhr:11*60+50,asr:14*60+40,maghrib:16*60+58,isha:18*60+22}; // made-up times when no city is picked
function simNow(){return new Date(Date.now()+TEST.off*60000)}
function simTo(p){const n=nowIn(),src=loc&&times?times.days[n.date]:DEMO,t0=src&&src[p];if(t0==null)return;TEST.off+=Math.round(t0+10-n.m);simRedraw()}
function simRedraw(){lastMin=-1;lastNow='';drawTimes();$('testNow').textContent=TEST.off?`${TEST.off>0?'+':'−'}${Math.floor(Math.abs(TEST.off)/60)}h ${Math.abs(TEST.off)%60}m`:'live'}
if(TEST.on){const bar=document.createElement('div');bar.className='testbar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Test mode');
  bar.innerHTML=`<button type="button" class="tbmin" aria-label="Minimise test bar" title="Minimise">–</button><b class="tbt">Test mode</b><span class="tbh">Jump to 10 min after:</span>${P.map(p=>`<button type="button" data-sim="${p}" class="c-${p}">${PK[p]}</button>`).join('')}<button type="button" data-sim="+60">+1 h</button><button type="button" data-sim="live">Live</button><span class="tbh">Clock: <b id="testNow">live</b></span>`;
  document.body.appendChild(bar);
  const tmin=v=>{bar.classList.toggle('min',v);bar.querySelector('.tbmin').textContent=v?'Test ▸':'–';try{localStorage.setItem('qadaa-testmin',v?'1':'')}catch(x){}};tmin(localStorage.getItem('qadaa-testmin')==='1');
  // Drag it anywhere. The place is kept as a share of the free space, so it stays on screen at any size, open or minimised.
  let at=null,grab=null,dragged=false;try{at=JSON.parse(localStorage.getItem('qadaa-testpos'))}catch(x){}
  const room=()=>[Math.max(1,innerWidth-bar.offsetWidth-8),Math.max(1,innerHeight-bar.offsetHeight-8)],in01=v=>Math.min(1,Math.max(0,v));
  const place=()=>{if(!at)return;bar.classList.add('put');const [w,h]=room();bar.style.left=4+at[0]*w+'px';bar.style.top=4+at[1]*h+'px'};place();
  addEventListener('resize',place);new ResizeObserver(place).observe(bar);
  bar.addEventListener('pointerdown',e=>{if(e.button)return;const r=bar.getBoundingClientRect();dragged=false;grab={x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top}});
  addEventListener('pointermove',e=>{if(!grab)return;if(!dragged){if(Math.hypot(e.clientX-grab.x,e.clientY-grab.y)<6)return;dragged=true;bar.setPointerCapture(e.pointerId)}
    const [w,h]=room();at=[in01((e.clientX-grab.dx-4)/w),in01((e.clientY-grab.dy-4)/h)];place()});
  const drop=()=>{if(grab&&dragged){try{localStorage.setItem('qadaa-testpos',JSON.stringify(at))}catch(x){}setTimeout(()=>{dragged=false})}grab=null};
  addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
  addEventListener('click',e=>{if(dragged){e.stopPropagation();e.preventDefault()}},true); // letting go isn't a press
  bar.querySelector('.tbmin').addEventListener('click',()=>tmin(!bar.classList.contains('min')));
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-sim]');if(!b)return;const v=b.dataset.sim;if(v==='live')TEST.off=0;else if(v==='+60')TEST.off+=60;else return simTo(v);simRedraw()});}

// Which prayer time we're in now, and the next one to come.
function where(){
  if(!loc&&!TEST.on)return null;const n=nowIn(),src=loc?times:{days:{[n.date]:DEMO,[addDay(n.date,1)]:DEMO}},td=src&&src.days[n.date];if(!td)return null;
  let cur='isha';P.forEach(p=>{if(td[p]!=null&&td[p]<=n.m)cur=p}); // current prayer: the last one whose time has come (Isha until Fajr)
  let next=null,left=0;for(const p of PT){if(p!=='sunrise'&&td[p]!=null&&td[p]>n.m){next=p;left=td[p]-n.m;break}}
  if(!next){const tm=src.days[addDay(n.date,1)]||td;next='fajr';left=24*60-n.m+tm.fajr}
  return {td,cur,next,left};
}
// Without a city (no prayer times), follow the time of day.
function heurPeriod(){const h=nowIn().m/60;return h<4.5||h>=19?'isha':h<12?'fajr':h<15.3?'dhuhr':h<17.5?'asr':'maghrib'}
var lastPeriod='';
function locName(){const t=L();if(loc.country){const c=((window.__cities||{})[loc.country]||[]).find(c=>c[0]===loc.city)||[loc.city];return `${cityName(c)}${lang==='ar'?'، ':', '}${regName(loc.country)}`}return loc.address||(times&&times.tz?times.tz.split('/').pop().replace(/_/g,' '):t.myLoc)}
function drawTimes(){
  const t=L(),w=where();
  const per=w?w.cur:heurPeriod();if(per!==lastPeriod){lastPeriod=per;document.documentElement.dataset.period=per}
  $('locTxt').textContent=locBusy?t.locating:loc?locName():t.pickCity2;$('locBtn').title=t.locH;
  P.forEach(p=>{const card=document.querySelector('.card.c-'+p);if(!card)return;const nx=!!w&&w.cur===p; // highlight the current prayer; its banner counts down to the next
    const sk=card.querySelector('.skt'),tv=w&&w.td[p]!=null?hhmm(w.td[p]):!loc&&!locBusy?'\u0000':'';if(sk&&sk.dataset.v!==tv+lang){sk.dataset.v=tv+lang;if(tv==='\u0000')sk.innerHTML=`<button type="button" class="pickcity" data-act="pickcity">${t.pickCity2}</button>`;else sk.textContent=tv}
    card.classList.toggle('isnext',nx);if(nx)card.setAttribute('aria-current','time');else card.removeAttribute('aria-current');
    let nb=card.querySelector('.nextban');if(nx){if(!nb){nb=document.createElement('div');nb.className='nextban';card.prepend(nb)}nb.innerHTML=`<span>${t.nextIn(t[w.next],t.hm(Math.floor(w.left/60),Math.floor(w.left%60)))}</span>`}else if(nb)nb.remove()});
  $('locMsg').hidden=!locErrK;if(locErrK)$('locMsg').textContent=t[locErrK];
  cbC.btn.disabled=locBusy;cbT.btn.disabled=locBusy||!selC;cbC.label();cbT.label();
  tick();
}
var lastNow='';
function tick(){
  const loc0=lang==='ar'?'ar-EG':'en-US',d=simNow(),z=tz();let o={timeZone:z};try{new Intl.DateTimeFormat('en',o)}catch(e){o={}}
  let hj='';try{hj=new Intl.DateTimeFormat(lang==='ar'?'ar-SA-u-ca-islamic-umalqura-nu-arab':'en-u-ca-islamic-umalqura',{...o,day:'numeric',month:'long',year:'numeric'}).format(d)}catch(e){}
  const h=`<span class="nowtw"><span class="nowt">${new Intl.DateTimeFormat(loc0,{...o,hour:'numeric',minute:'2-digit'}).format(d)}</span><span class="nowday">${new Intl.DateTimeFormat(loc0,{...o,weekday:'long'}).format(d)}</span></span><span class="nowsep" aria-hidden="true"></span><span class="nowd"><span>${new Intl.DateTimeFormat(loc0,{...o,day:'numeric',month:'long',year:'numeric'}).format(d)}</span>${hj?`<span>${hj}</span>`:''}</span>`;
  if(h!==lastNow){lastNow=h;document.querySelectorAll('.nowline').forEach(e=>e.innerHTML=h)}
}
var lastMin=-1;
setInterval(()=>{tick();const n=nowIn(),m=Math.floor(n.m);if(m!==lastMin){lastMin=m;if(loc&&times&&!times.days[addDay(n.date,1)])loadTimes();else drawTimes()}},1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){lastMin=-1;if(loc)loadTimes()}});

// Light/dark: follows the browser's setting until the visitor picks one with the button.
const darkMQ=matchMedia('(prefers-color-scheme: dark)');
var theme=null;try{theme=localStorage.getItem('qadaa-theme')}catch(e){}if(theme!=='light'&&theme!=='dark')theme=null;
const curTheme=()=>theme||(darkMQ.matches?'dark':'light');
const TICON={light:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 1.8v2.2M10 16v2.2M1.8 10h2.2M16 10h2.2M4.2 4.2l1.6 1.6M14.2 14.2l1.6 1.6M4.2 15.8l1.6-1.6M14.2 5.8l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',dark:'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.3A7 7 0 0 1 7.7 3.5a7 7 0 1 0 8.8 8.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'};
function drawTheme(){const t=L(),c=curTheme(),n=c==='dark'?t.thDark:t.thLight;document.documentElement.dataset.theme=c;const b=$('themeBtn');b.innerHTML=TICON[c]+`<span>${n}</span>`;b.setAttribute('aria-label',t.thAria(n));b.title=t.thAria(n)}
$('themeBtn').addEventListener('click',()=>{theme=curTheme()==='dark'?'light':'dark';hit('theme');try{localStorage.setItem('qadaa-theme',theme)}catch(e){}drawTheme()});
darkMQ.addEventListener('change',()=>{if(!theme)drawTheme()});
{const _r0=render;render=function(){_r0();drawTimes();drawTheme();$('openSet').setAttribute('aria-expanded',!!setOpen);$('total').setAttribute('aria-expanded',!!setOpen)}}
loadTimes();

/* ---------- storage: this browser always; Google Drive app folder when signed in ---------- */
function snapshot(){const pr={};P.forEach(p=>pr[p]={remaining:Math.max(0,Math.round(+st[p].remaining||0)),done:Math.max(0,Math.round(+st[p].done||0))});return {v:1,prayers:pr,settings:{goal:settings.goal===2?2:1,today:settings.today||null,days:settings.days||{}},fast,updatedAt:meta.updatedAt}}
// a whole number from 0 up, whatever the saved data says
const whole=v=>{const n=Math.round(+v);return n>0&&n<1e15?n:0};
// saved fasting data, checked; a copy saved before fasting existed has none, and then what is here stays
function fastOf(f){const n={};(Array.isArray(f.list)?f.list:[]).forEach(r=>{if(r&&whole(r.n))n[whole(r.y)]=(n[whole(r.y)]||0)+whole(r.n)});
  const days={};Object.entries(f.days&&typeof f.days==='object'?f.days:{}).forEach(([k,y])=>{if(/^\d{4}-\d\d-\d\d$/.test(k))days[k]=whole(y)});
  return {goal:[1,2,3,4,5,6,7].includes(+f.goal)?+f.goal:2,list:Object.entries(n).map(([y,n])=>({y:+y,n})),days}}
function apply(d){if(!d||!d.prayers)return;hist.length=0;if(d.fast){fast=fastOf(d.fast);fHist.length=0}P.forEach(p=>{const v=d.prayers[p]||{};st[p]={remaining:whole(v.remaining),done:whole(v.done)}});const s=d.settings||{};settings={goal:+s.goal===2?2:1,days:(s.days&&typeof s.days==='object'&&!Array.isArray(s.days))?s.days:{},today:s.today||(s.goalDate?{date:s.goalDate,n:+s.goal===2?2:1,applied:s.goalApplied||{}}:null)};meta.updatedAt=+d.updatedAt||0}
function persist(changed){
  if(changed)meta.updatedAt=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify({...snapshot(),owner:meta.owner||''}))}catch(e){console.warn(e)}
  if(changed)queueSync();
}
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d){apply(d);meta.owner=d.owner||''}}catch(e){}
loaded=true;col=true;

const CID='619285846838-proa5n1k63f6h5frjr181tr2u85gkqq6.apps.googleusercontent.com';
const SCOPE='https://www.googleapis.com/auth/drive.appdata email';
const GK='qadaa-google',FILE='qadaa.json';
const REDIR=location.origin+location.pathname.replace(/index\.html$/,'');
let G=null,syncT=0,syncing=false,again=false,needReconnect=false;
try{G=JSON.parse(localStorage.getItem(GK)||'null')}catch(e){}
const saveG=()=>{try{G?localStorage.setItem(GK,JSON.stringify(G)):localStorage.removeItem(GK)}catch(e){}};
const tokenOk=()=>!!(G&&G.token&&G.exp>Date.now());
function authUrl(prompt,hint){
  const s=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
  try{sessionStorage.setItem('qadaa-state',s)}catch(e){}
  const u=new URLSearchParams({client_id:CID,redirect_uri:REDIR,response_type:'token',scope:SCOPE,include_granted_scopes:'true',state:s,prompt});
  if(hint)u.set('login_hint',hint);
  return 'https://accounts.google.com/o/oauth2/v2/auth?'+u;
}
function signIn(){if(!(G&&G.email))hit('signin_start');persist(false);location.assign(authUrl('select_account'))}
function silent(){
  let tried='';try{tried=sessionStorage.getItem('qadaa-silent')}catch(e){}
  if(tried){needReconnect=true;ui();return false}
  try{sessionStorage.setItem('qadaa-silent','1')}catch(e){}
  persist(false);location.replace(authUrl('none',G&&G.email));return true;
}
function setSync(k){const el=$('sync');if(!k){el.hidden=true;return}el.hidden=false;el.className='sync'+(k==='synced'?' ok':k==='syncErr'?' bad':'');el.textContent=L()[k];el.dataset.k=k}
// The sign-in panel only opens from the header's Sign in button.
var gateOpen=false;
function openGate(){gateOpen=true;ui();$('signin').focus({preventScroll:true})}
function closeGate(){gateOpen=false;ui();$('hdrIn').focus({preventScroll:true})}
function ui(){
  const t=L(),on=!!(G&&G.email);
  $('who').textContent=on?G.email:'';
  $('signout').hidden=!on;$('hdrIn').hidden=on&&!needReconnect;
  $('gate').hidden=!gateOpen;
  $('gateH').textContent=needReconnect?t.reH:t.gateH;$('gateP').textContent=needReconnect?t.reP:t.gateP;
  if(!on)setSync(null);else if(needReconnect)setSync(null);else if($('sync').hidden)setSync('synced');
}
async function api(method,url,body,type){
  const r=await fetch(url,{method,headers:{Authorization:'Bearer '+G.token,...(type?{'Content-Type':type}:{})},body});
  if(r.status===401){G.token='';saveG();throw Object.assign(new Error('auth'),{auth:true})}
  if(!r.ok)throw new Error(method+' '+r.status);
  return r;
}
async function findFile(){
  if(G.fileId)return G.fileId;
  const r=await api('GET','https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&fields=files(id,modifiedTime)&pageSize=10&q='+encodeURIComponent(`name='${FILE}' and trashed=false`));
  const f=(await r.json()).files||[];G.fileId=f.length?f[0].id:'';saveG();return G.fileId;
}
async function readRemote(id){const r=await api('GET',`https://www.googleapis.com/drive/v3/files/${id}?alt=media`);return r.json()}
async function writeRemote(){
  const body=JSON.stringify(snapshot());
  const id=await findFile();
  if(id){await api('PATCH',`https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media`,body,'application/json');return}
  const b='qadaa'+Date.now();
  const multi=`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({name:FILE,parents:['appDataFolder']})}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--`;
  const r=await api('POST','https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',multi,'multipart/related; boundary='+b);
  G.fileId=(await r.json()).id;saveG();
}
const sumOf=d=>P.reduce((a,p)=>a+(+((d.prayers||{})[p]||{}).remaining||0),0);
const fSumOf=d=>((d.fast||{}).list||[]).reduce((a,r)=>a+(+r.n||0),0),fHas=d=>!!d.fast&&(fSumOf(d)>0||Object.keys(d.fast.days||{}).length>0);
const hasData=d=>!!d&&(fHas(d)||P.some(p=>{const v=(d.prayers||{})[p]||{};return +v.remaining||+v.done}));
const fKey=d=>JSON.stringify(fastOf(d.fast||{}),(k,v)=>k==='list'?[...v].sort((a,b)=>a.y-b.y):v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
const same=(a,b)=>(!a.fast||!b.fast||fKey(a)===fKey(b))&&P.every(p=>{const x=(a.prayers||{})[p]||{},y=(b.prayers||{})[p]||{};return (+x.remaining||0)===(+y.remaining||0)&&(+x.done||0)===(+y.done||0)});
function choose(remote){
  return new Promise(res=>{
    const t=L(),m=$('cModal'),tot=d=>t.totalOf(fmt(sumOf(d)))+(fSumOf(d)?' · '+t.fTotOf(fmt(fSumOf(d))):'');
    $('cDrive').innerHTML=`${t.useDrive()}<small>${tot(remote)}</small>`;
    $('cLocal').innerHTML=`${t.useLocal()}<small>${tot(snapshot())}</small>`;
    m.hidden=false;$('cDrive').focus();
    $('cDrive').onclick=()=>{m.hidden=true;res('drive')};$('cLocal').onclick=()=>{m.hidden=true;res('local')};
  });
}
async function sync(first){
  if(!tokenOk()){if(G&&G.email&&!needReconnect)silent();return}
  if(syncing){again=true;return}
  syncing=true;setSync('syncing');
  try{
    const id=await findFile();
    if(!id){await writeRemote()}
    else{
      const R=await readRemote(id),L0=snapshot();
      if(first&&meta.owner!==G.email){
        let pick='drive';
        if(!hasData(R))pick='local';
        else if(hasData(L0)&&!same(R,L0))pick=await choose(R);
        if(pick==='drive'){apply(R);render()}else{meta.updatedAt=Date.now();await writeRemote()}
      }else if((+R.updatedAt||0)>meta.updatedAt){apply(R);render()}
      else if(meta.updatedAt>(+R.updatedAt||0)){await writeRemote()}
    }
    meta.owner=G.email;persist(false);setSync('synced');
  }catch(e){
    console.warn(e);
    if(e.auth){if(!silent())setSync(null)}else{setSync('syncErr');clearTimeout(syncT);syncT=setTimeout(()=>sync(false),30000)}
  }finally{syncing=false;if(again){again=false;queueSync()}}
}
function queueSync(){if(!(G&&G.email))return;clearTimeout(syncT);if(tokenOk())setSync('syncing');syncT=setTimeout(()=>sync(false),1200)}

async function afterRedirect(){
  const h=new URLSearchParams(location.hash.slice(1));
  if(!h.has('access_token')&&!h.has('error'))return false;
  let st0='';try{st0=sessionStorage.getItem('qadaa-state')||''}catch(e){}
  history.replaceState(null,'',location.pathname+location.search);
  if(!st0||h.get('state')!==st0){return false}
  try{sessionStorage.removeItem('qadaa-state')}catch(e){}
  if(h.has('error')){
    if(G&&G.email){needReconnect=true;ui()}
    else if(h.get('error')!=='access_denied')toast(L().signErr);
    return true;
  }
  if(!(h.get('scope')||'').includes('drive.appdata')){toast(L().signErr);return true}
  const tok=h.get('access_token'),exp=Date.now()+(+h.get('expires_in')||3600)*1000-60000;
  let email=G&&G.email||'';
  try{const r=await fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+tok}});if(r.ok)email=(await r.json()).email||email}catch(e){}
  if(!email)email='Google';
  if(!(G&&G.email))hit('signin_done');
  const sameAcct=G&&G.email===email;
  G={email,token:tok,exp,fileId:sameAcct?G.fileId:''};saveG();
  try{sessionStorage.removeItem('qadaa-silent')}catch(e){}
  needReconnect=false;ui();await sync(true);return true;
}

$('signin').addEventListener('click',signIn);
$('hdrIn').addEventListener('click',openGate);
$('gate').addEventListener('click',e=>{if(e.target.id==='gate')closeGate()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&gateOpen)closeGate()});
$('gateHide').addEventListener('click',closeGate);
$('signout').addEventListener('click',()=>{
  if(G&&G.token)fetch('https://oauth2.googleapis.com/revoke',{method:'POST',body:new URLSearchParams({token:G.token})}).catch(()=>{});
  G=null;saveG();needReconnect=false;meta.owner='';persist(false);setSync(null);ui();toast(L().signedOutMsg);
});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&tokenOk())sync(false)});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{apply(JSON.parse(e.newValue));render()}catch(x){}}});
/* ---------- phones: Home screen and bottom tabs ---------- */
const PH={edit:null,back:'home',lift:0};
// iPhone keyboard: Safari pushes the whole page up when a number box low on the screen gets focus, and on a page too short
// to scroll it can stay pushed up (an empty gap at the bottom) after the keyboard closes. So before a count opens for typing,
// slide its row into the top part of the screen, where the keyboard never covers it, and slide it back afterwards.
function phLift(el){
  const R=document.documentElement,b=el.getBoundingClientRect().bottom+PH.lift;
  PH.lift=Math.max(0,Math.round(b-innerHeight*.4));R.style.setProperty('--lift',PH.lift+'px');R.classList.remove('settle');R.classList.toggle('lift',PH.lift>0);
}
function phSettle(){
  const R=document.documentElement;
  if(PH.lift){PH.lift=0;R.classList.add('settle');R.classList.remove('lift');setTimeout(()=>{if(!PH.lift)R.classList.remove('settle')},320)}
  [60,400].forEach(ms=>setTimeout(phUnstick,ms));
}
const typing=()=>{const a=document.activeElement;return !!a&&a.matches('input:not([type=checkbox]),select,textarea')};
// A tiny scroll there and back makes Safari put the page and the pinned bars where they belong.
function phUnstick(){
  if(!mqP.matches||typing())return;
  const B=document.body,h=document.documentElement,y=Math.max(0,Math.min(scrollY,h.scrollHeight-innerHeight));
  B.style.minHeight=h.scrollHeight+2+'px';scrollTo(0,y+1);void B.offsetHeight;B.style.minHeight='';scrollTo(0,y);
}
document.addEventListener('click',e=>{if(!mqP.matches)return;const b=e.target.closest('#ph [data-ph-act=edit],#grid [data-act=edit]');if(b&&!b.disabled)phLift(b.closest('.phrow,.card'))},true);
document.addEventListener('focusout',e=>{if(mqP.matches&&e.target.matches('input:not([type=checkbox])'))setTimeout(()=>{if(!typing())phSettle()},180)});
const RING='<svg class="ring" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; // not done yet
// under the start card, in Arabic in both languages: Sahih al-Bukhari 597
const HADITH='<div class="phhad" lang="ar" dir="rtl"><p>«مَن نَسِيَ صلاةً فليُصَلِّ إذا ذكرها، لا كفّارةَ لها إلا ذلك»</p><small>رواه البخاري</small></div>';
const tabNow=()=>document.documentElement.dataset.tab;
const CK='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// sun height (or the moon) for each prayer, drawn small behind the next prayer panel
const ORB={fajr:78,dhuhr:26,asr:46,maghrib:80};
const phOrb=p=>p==='isha'?'<svg class="phorb" viewBox="0 0 60 60" style="top:46%" aria-hidden="true"><path d="M37 14a17 17 0 1 0 10 25A14 14 0 0 1 37 14z" fill="#f4f1dc"/></svg>':`<svg class="phorb" viewBox="0 0 60 60" style="top:${ORB[p]}%" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="#fff6d6" opacity=".16"/><circle cx="30" cy="30" r="21" fill="#fff6d6" opacity=".2"/><circle cx="30" cy="30" r="14" fill="#fff6d6" opacity=".95"/></svg>`;
function phNextHtml(){
  const t=L(),w=where();
  if(!w)return `<button type="button" class="phnext" data-ph-act="loc"><span class="phn1"><b>${loc?(locBusy?t.locating:t.timesErr):t.phPick}</b></span></button>`;
  const m=nowIn().m,at=(m+w.left)%1440,gone=(m-w.td[w.cur]+1440)%1440,pc=Math.min(100,gone/(gone+w.left)*100); // how far we are from the current prayer to the next
  return `<button type="button" class="phnext${w.next==='isha'||w.next==='fajr'?' stars':''}" style="--s1:${SKY[w.next][0]};--s2:${SKY[w.next][1]}" data-ph-act="loc">${phOrb(w.next)}<span class="phn1"><small>${t.phNext}</small><b>${t[w.next]} <i lang="${lang==='ar'?'en':'ar'}">${t.alt[w.next]}</i></b></span><span class="phn1 phn2"><b>${hhmm(Math.round(at)).replace(/\s*([^\d٠-٩:\s]+)$/,'<u>$1</u>')}</b><small>${t.phIn(t.hm(Math.floor(w.left/60),Math.floor(w.left%60))).replace(/[\d٠-٩]+/g,'<em>$&</em>')}</small></span><i class="phprog"><i style="width:${pc.toFixed(1)}%"></i></i></button>`;
}
function phRow(p,td,g){
  const t=L(),s=st[p],a=+(td||{})[p]||0,on=a>=g||(a>0&&s.remaining<=0),w=where(),tm=w&&w.td[p]!=null?hhmm(w.td[p]):'',ed=PH.edit===p;
  const num=ed?`<input id="ph-in" name="ph-in" type="text" maxlength="7" inputmode="numeric" enterkeyhint="done" autocomplete="off" value="${dig(s.remaining)}" aria-label="${t.editLbl(t[p])}">`
    :`<button type="button" class="phnum" data-ph-act="edit" data-p="${p}" aria-label="${t.edit} ${t[p]}: ${fmt(s.remaining)}">${fmt(s.remaining)}</button>`;
  const btn=ed?`<button type="submit" class="phck save" aria-label="${t.save}">${CK}</button>`
    :`<button type="button" class="phck${on?' on':''}" data-ph-act="tick" data-p="${p}" aria-pressed="${on}" ${!on&&s.remaining<=0?'disabled':''} aria-label="${on?t.phUntick(t[p]):t.phTick(t[p])}">${on?CK:a>0?`<i>${fmt(a)}/${fmt(g)}</i>`:RING}</button>`;
  return `<form class="phrow" data-p="${p}"><span class="phsky${p==='isha'?' stars':''}" style="background:linear-gradient(180deg,${SKY[p][0]},${SKY[p][1]})" aria-hidden="true">${phOrb(p)}</span><span class="phname"><b>${t[p]}</b><small>${tm}</small></span>${num}${btn}</form>`;
}
function phRender(force){
  if(PH.lift&&!PH.edit&&!editing)phSettle();
  if(!force&&PH.edit&&$('ph-in'))return; // don't lose a number being typed
  const t=L(),td=tdy().applied,g=goalN(),gp=goalProg(),tot=P.reduce((a,p)=>a+st[p].remaining,0),dn=P.reduce((a,p)=>a+st[p].done,0),raw=tot+dn?dn/(tot+dn)*100:0,pct=Math.floor(raw),was=PH.a,fresh=was&&was.day===todayStr();
  $('ph').innerHTML=`<div id="phNext">${phNextHtml()}</div>
   <div class="phtot"><button type="button" data-ph-act="set" aria-label="${fmt(tot)} ${lang==='ar'?arLeft(tot):t.phLeft}. ${t.setBtn}"><b>${fmt(tot)}</b> <span>${lang==='ar'?arLeft(tot):t.phLeft}</span></button><small>${t.phPct(fmt(pct))}</small><div class="phbar"><i style="width:${PH.w??raw}%"></i></div></div>
   ${isFresh()?`<div class="phcard phstart"><h2>${t.startH}</h2><p>${t.startP}</p><button type="button" class="go" data-ph-act="set">${t.setBtn}</button><button type="button" data-ph-act="calc">${t.startCalc}</button></div>${HADITH}`:`<div class="phcard"><div class="phhead"><div><h2>${t.phToday}</h2><small>${t.phOf(fmt(gp.x),fmt(gp.y))}</small></div><div class="phgoal"><span>${t.phGoalLbl}</span><span class="seg" role="radiogroup" aria-label="${t.goalLbl}">${[1,2].map(n=>`<button type="button" role="radio" aria-checked="${n===g}" data-ph-act="goal" data-n="${n}">${fmt(n)}</button>`).join('')}</span></div></div>${P.map(p=>phRow(p,td,g)).join('')}</div>`}`;
  const rest=P.filter(p=>(+td[p]||0)<g&&st[p].remaining>0).length,b=$('phGoal');
  b.className=gp.done?'done':'';b.disabled=gp.done||!rest; // once done it's a status; the Undo button beside it takes it back
  b.innerHTML=`${CK}<span><b>${gp.done?t.phDone:gp.any&&rest<5?t.phRest(rest):t.phMark}</b></span>`;
  histUi();
  // animate only what just changed: ticks (one after another), counts and the progress bar
  let k=0;P.forEach(p=>{const row=document.querySelector(`.phrow[data-p=${p}]`),n=+td[p]||0;if(fresh&&n>was[p]){row.style.setProperty('--i',k++);row.classList.add('just')}else if(fresh&&n<was[p])row.classList.add('back')});
  if(fresh&&gp.done&&!was.done)b.classList.add('just');
  PH.a={day:todayStr(),done:gp.done};P.forEach(p=>PH.a[p]=+td[p]||0);
  if(PH.w!=null&&PH.w!==raw){const i=document.querySelector('.phbar i');i.getBoundingClientRect();i.style.width=raw+'%'}PH.w=raw;
}
const PHO={home:0,prayers:2,fast:3.5,calc:4};let phAt=null;
function phSlide(){ // phones: a newly opened screen fades in and glides into place, from the side its tab is on
  const at=PHO[tabNow()]+(setOpen?1:0),was=phAt;phAt=at;
  if(was===null||was===at||!mqP.matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const x=(at>was?1:-1)*(document.documentElement.dir==='rtl'?-1:1)*36,o={duration:260,easing:'cubic-bezier(.2,.8,.2,1)'};
  ['#ph','#fast','.total','#today','#grid','#setup','#calc'].forEach(q=>{const e=document.querySelector(q);if(e&&e.offsetWidth)e.animate([{opacity:0,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],o)});
  [document.querySelector('.phact'),$('fBar')].forEach(g=>{if(g.offsetWidth)g.animate([{opacity:0},{opacity:1}],o)});
}
function phTab(){ // keep the open tab in step with the calculator and Set counts panels
  const R=document.documentElement;
  if(mqP.matches){if(calcOpen)R.dataset.tab='calc';else if(setOpen)R.dataset.tab='prayers';else if(tabNow()==='calc')R.dataset.tab='home'}
  document.querySelectorAll('#phBar [data-go]').forEach(b=>{if(b.dataset.go===tabNow())b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
}
function phGo(k){
  if(k==='past'){openCal();return}
  if(k==='fast'&&k===tabNow())return;
  if(k!=='calc'&&k!==tabNow())hit('screen_'+k);
  view=k==='fast'?'fast':'pray';document.documentElement.dataset.view=view;
  if(editing)editing=null;PH.edit=null;
  document.documentElement.dataset.tab=k;
  if(k!=='prayers')setOpen=false;
  if((k==='calc')!==calcOpen)toggleCalc(k==='calc');else render();
  scrollTo(0,0);
}
$('phBar').addEventListener('click',e=>{
  const n=e.target.closest('[data-go]');if(n){const k=n.dataset.go;return k==='past'?phGo(k):tabNow()==='fast'?k!=='fast'&&fLeave(()=>phGo(k),n):k==='prayers'?phGo(k):leaveSet(()=>phGo(k),n)}
  if(e.target.closest('#phGoal'))$('goalBtn').click();
  else if(e.target.closest('#phUndo'))undoLast()
});
$('ph').addEventListener('click',e=>{
  const b=e.target.closest('[data-ph-act]');if(!b||b.disabled)return;const p=b.dataset.p,k=b.dataset.phAct,t=L();
  if(k==='loc')openLoc();
  else if(k==='set')openSet();
  else if(k==='calc')phGo('calc');
  else if(k==='goal')document.querySelector(`#today [data-goal="${b.dataset.n}"]`).click();
  else if(k==='edit'){PH.edit=p;phRender(true);const i=$('ph-in');i.focus({preventScroll:true});i.select()}
  else if(k==='tick'){
    if(!b.classList.contains('on')){hit('pray_one');change(p,-1,1,t.prayed(t[p]),1);return}
    const before={...st[p]},sb={...settings},td=tdy(),d=Math.min(+td.applied[p]||0,before.done);
    st[p]={remaining:before.remaining+d,done:before.done-d};delete td.applied[p];settings={...settings,today:td};save();render();
    toast(t.phBack(t[p]),()=>{st[p]=before;settings=sb;save();render()});
  }
});
// Prayers tab: show which counts just changed
document.addEventListener('click',e=>{
  const b=e.target.closest('#allBtn,#allUndo,#goalBtn,#grid [data-act=pray],#grid [data-act=miss]');if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')return;
  const was=P.map(p=>st[p].remaining);
  setTimeout(()=>{let k=0;
    const all=(b.closest('.allgrp')||b.id==='goalBtn')&&b;if(all){all.classList.remove('go');void all.offsetWidth;all.classList.add('go');setTimeout(()=>all.classList.remove('go'),1100)}
    P.forEach((p,i)=>{const d=st[p].remaining-was[i],c=document.querySelector('.card.c-'+p);if(!c)return;c.classList.remove('hit','up');if(!d)return;
      const nr=c.querySelector('.numrow');nr.dataset.hit=(d>0?'+':'−')+fmt(Math.abs(d));c.style.setProperty('--i',k++);void c.offsetWidth;c.classList.add('hit');if(d>0)c.classList.add('up');
      clearTimeout(c._hit);c._hit=setTimeout(()=>c.classList.remove('hit','up'),1500)})},0);
},true);
function phSave(){
  const p=PH.edit,i=$('ph-in');if(!p||!i)return;const v=parseInt(toLat(i.value),10);PH.edit=null;
  if(!isNaN(v)&&v>=0&&v!==st[p].remaining){const before={...st[p]};st[p]={...before,remaining:v};save();render();toast(L().set(L()[p]),()=>{st[p]=before;save();render()})}
  else phRender(true);
}
$('ph').addEventListener('submit',e=>{e.preventDefault();phSave()});
$('ph').addEventListener('focusout',e=>{if(e.target.id==='ph-in')setTimeout(()=>{if(PH.edit&&document.activeElement!==$('ph-in'))phSave()},150)});
$('ph').addEventListener('keydown',e=>{if(e.key==='Escape'&&PH.edit){PH.edit=null;phRender(true)}});
mqP.addEventListener('change',()=>{if(mqP.matches)document.documentElement.dataset.tab=view==='fast'?'fast':calcOpen?'calc':setOpen?'prayers':'home';render()});
{const _d=drawTimes;drawTimes=function(){_d();if($('phNext'))$('phNext').innerHTML=phNextHtml();P.forEach(p=>{const w=where(),el=document.querySelector(`.phrow[data-p=${p}] .phname small`);if(el)el.textContent=w&&w.td[p]!=null?hhmm(w.td[p]):''});
  let o={timeZone:tz()};try{new Intl.DateTimeFormat('en',o)}catch(e){o={}}const d=simNow(),ar=lang==='ar';let hj='';try{hj=new Intl.DateTimeFormat(ar?'ar-SA-u-ca-islamic-umalqura-nu-arab':'en-u-ca-islamic-umalqura',{...o,day:'numeric',month:'long'}).format(d)}catch(e){}
  $('phDate').textContent=[new Intl.DateTimeFormat(ar?'ar-EG':'en-US',{...o,weekday:'long'}).format(d),hj].filter(Boolean).join(' · ')}}
{const _p=render;render=function(){_p();phTab();phRender();phSlide()}}

/* ---------- fasting: its own page and counter, apart from the prayers ---------- */
// fast.list = days still owed from each Ramadan (y is the Hijri year, 0 when only a total was typed).
// fast.days = the days fasted as qadaa, each with the Ramadan it was taken from, so unmarking gives it back to the same one.
const HJ=(()=>{try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'});return f.resolvedOptions().calendar.startsWith('islamic')?f:null}catch(e){return null}})();
const hijC=new Map();
// the Hijri date of a day, or null in a browser that doesn't know the calendar
function hij(k){if(!HJ)return null;if(!hijC.has(k)){const o={};HJ.formatToParts(new Date(k+'T12:00Z')).forEach(p=>o[p.type]=parseInt(p.value,10));hijC.set(k,{y:o.year,m:o.month,d:o.day})}return hijC.get(k)}
// days a make-up fast can't be on: Ramadan itself, both Eids and the three days after Eid al-Adha
function noFast(k){const h=hij(k);return !h?'':h.m===9?'fRam':h.m===10&&h.d===1?'fFitr':h.m===12&&h.d===10?'fAdha':h.m===12&&h.d>10&&h.d<14?'fTash':''}
let ramC=null;
// the coming Ramadan: its Hijri year, its first day and how many days are left until it (0 while it is Ramadan)
function nextRam(){
  const k=todayStr(),h=hij(k);if(!h)return null;if(ramC&&ramC.day===k)return ramC;
  if(h.m===9)return ramC={day:k,y:h.y,k:addDay(k,1-h.d),n:0,d:h.d};
  for(let i=1;i<360;i++){const x=addDay(k,i),a=hij(x);if(a.m===9)return ramC={day:k,y:a.y,k:x,n:i}}
  return null;
}
const ramG=y=>Math.floor((y-1/3)*.970224+622.54); // the Gregorian year a Ramadan starts in
const lastRam=()=>{const h=hij(todayStr());return h?(h.m>=9?h.y:h.y-1):Math.floor((new Date().getFullYear()-622.54)/.970224+1/3)};
const fLeftN=()=>fast.list.reduce((a,r)=>a+r.n,0),fDoneN=()=>Object.keys(fast.days).length;
const fFresh=()=>!fLeftN()&&!fDoneN();
const fWeek=()=>{const k=todayStr(),b=(new Date(k+'T12:00Z').getUTCDay()+1)%7;let n=0;for(let i=0;i<7;i++)if(fast.days[addDay(k,i-b)]!==undefined)n++;return n}; // Saturday to Friday
const ramName=y=>L().fRamN(dig(ramG(y))); // people know a Ramadan by its Gregorian year; the Hijri one goes under it
// a list of Ramadans changed so that it adds up to v days: the change goes to the latest Ramadan, then to the one before it, 30 days at most in each
const F_MAX=3000;
function fSpread(list,v){
  const rows=list.map(r=>({...r})),made={};Object.values(fast.days).forEach(y=>made[y]=(made[y]||0)+1);
  let d=v-rows.reduce((a,r)=>a+r.n,0);
  for(let y=lastRam();d>0;y--){let r=rows.find(r=>r.y===y);const k=Math.min(d,Math.max(0,30-(made[y]||0)-(r?r.n:0)));if(!k)continue;if(!r)rows.push(r={y,n:0});r.n+=k;d-=k}
  rows.sort((a,b)=>b.y-a.y);
  for(const r of rows){if(d>=0)break;const k=Math.min(r.n,-d);r.n-=k;d+=k}
  return rows;
}
// totals saved before 26 December had no Ramadan (y 0): they move to the latest one
function fNoYear(){
  if(!fast.list.some(r=>!r.y)&&!Object.values(fast.days).includes(0))return;
  const n=fLeftN(),top=lastRam();fast={...fast,days:Object.fromEntries(Object.entries(fast.days).map(([k,y])=>[k,y||top]))};
  fast.list=fSpread(fast.list.filter(r=>r.y),n);
}
let fM=null,fSet=null; // the month shown; the Set days panel while it is open

function fDo(next,msg,big){
  const was=fast;fast=next;persist(true);render();
  toast(msg||'',()=>{fast=was;fSet=null;persist(true);render()},!!big,fHist);
}
function fUndo(){const f=fHist.pop();if(!f)return;document.querySelectorAll('.ffly').forEach(x=>x.remove());hit('undo');undoFn=null;$('toast').classList.remove('on');f()}
function fMark(k,late=0){
  const days={...fast.days},on=days[k]!==undefined,list=fast.list.map(r=>({...r}));
  if(on){const y=days[k];delete days[k];const r=list.find(r=>r.y===y);if(r)r.n++;else list.push({y,n:1})}
  else{if(k>todayStr()||noFast(k))return;const r=list.filter(r=>r.n>0).sort((a,b)=>a.y-b.y)[0];if(!r)return;r.n--;days[k]=r.y;hit('fast_day')} // the oldest Ramadan first
  const w=fWeek(),y=days[k];fDo({...fast,list,days});if(on)return;
  // a Ramadan finished, all of them finished, or the week's goal reached
  const t=L(),fin=!fLeftN()?t.fFinAll:!list.find(r=>r.y===y).n?t.fFin(ramName(y)):'';
  if(fin||(w<fast.goal&&fWeek()>=fast.goal))setTimeout(()=>{if(fast.days[k]!==undefined)cheer(fin)},late)
}
function fMiss(){fDo({...fast,list:fSpread(fast.list,Math.min(F_MAX,fLeftN()+1))})}

/* Set days */
const fRows=()=>{const top=lastRam();return [top,top-1,top-2].map(y=>({y,n:0}))};
function fOpen(){
  const own=fast.list.filter(r=>r.n>0).map(r=>({...r})).sort((a,b)=>b.y-a.y);
  fSet={total:false,rows:own.length?own:fRows(),dirty:false};
}
const fSum=()=>fSet.rows.reduce((a,r)=>a+r.n,0);
const fClose=()=>{fSet=null;render()};
const fLeave=(fn,back)=>fSet&&fSet.dirty?ask('leaveQ','leaveP','leaveYes',()=>{fSet=null;fn()},back,'leaveNo'):(fSet=null,fn());
function fSave(){
  const n=fSum();if(!n&&fFresh())return;hit('fast_set');
  const list=fSet.rows.filter(r=>r.n>0).map(r=>({...r}));
  fSet=null;fDo({...fast,list},L().fSetDone,true);scrollTo(0,0);
}
// Clear empties the boxes, and the saved days left with them. The days already made up stay
function fClear(back){
  const empty=()=>{const rows=fRows();fSet={total:fSet.total,rows,base:rows,dirty:false}};
  if(!fLeftN()){empty();render();return}
  ask('fClrQ','fClrP','clrYes',()=>{empty();fDo({...fast,list:[]},L().fClrDone,true)},back);
}
function fReset(back){ask('fResetQ','fResetP','resetYes',()=>{fSet=null;fM=null;fDo({...fast,list:[],days:{}},L().fResetDone,true)},back)}

/* drawing */
const FMOON='<svg class="fmoon" viewBox="0 0 60 60" aria-hidden="true"><path d="M37 14a17 17 0 1 0 10 25A14 14 0 0 1 37 14z" fill="#f4f1dc"/></svg>',CHEV='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const UNDO='<svg class="ua" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M7 5L3 9l4 4M3.5 9H12a5 5 0 0 1 0 10h-2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function fRamHtml(){
  const t=L(),r=nextRam();if(!r)return '';
  return `<div class="fram">${FMOON}<span><b>${ramName(r.y)}</b><small>${r.n?t.fNext:t.fNow} · ${t.fAH(dig(r.y))}</small></span><span class="e"><b>${r.n?dLabel(r.k,{day:'numeric',month:'short'}):t.fDayN(fmt(r.d))}</b>${r.n?`<small>${t.fIn(fmt(r.n))}</small>`:''}</span></div>`;
}
function fPace(){
  const t=L(),r=nextRam(),left=fLeftN(),g=fast.goal;if(!left)return t.fAll;if(!r||!r.n)return '';
  let n=0;for(let i=fast.days[todayStr()]!==undefined?1:0;i<r.n;i++)if(!noFast(addDay(todayStr(),i)))n++; // days that can still be fasted before Ramadan
  const can=Math.min(n,Math.floor(n/7)*g+Math.min(g,n%7));return can>=left?t.fPaceOk(fmt(g)):t.fPaceNo(fmt(g),fmt(left-can));
}
const fGoalHtml=()=>`<span class="seg" role="radiogroup" aria-label="${L().fGoal}">${[1,2,3,4,5,6,7].map(n=>`<button type="button" role="radio" aria-checked="${n===fast.goal}" data-f="goal" data-n="${n}">${fmt(n)}</button>`).join('')}</span>`;
function fCalHtml(){
  const t=L(),loc=lang==='ar'?'ar-EG':'en-US',y=fM.getFullYear(),m=fM.getMonth(),today=todayStr(),first=(new Date(y,m,1).getDay()+1)%7,n=new Date(y,m+1,0).getDate(),left=fLeftN(),now=new Date();
  let h='',c=0;
  for(let i=0;i<7;i++)h+=`<span class="wd" aria-hidden="true">${new Intl.DateTimeFormat(loc,{weekday:lang==='ar'?'narrow':'short'}).format(new Date(2024,0,6+i))}</span>`;
  h+='<i></i>'.repeat(first);
  for(let d=1;d<=n;d++){const k=ds(new Date(y,m,d)),on=fast.days[k]!==undefined,no=noFast(k);if(on)c++;
    h+=`<button type="button" data-f="day" data-k="${k}" class="${on?'on':''}${k===today?' now':''}${no?' no':''}" aria-pressed="${on}" ${!on&&(k>today||no||!left)?'disabled':''} ${no?`title="${t[no]}"`:''} aria-label="${dLabel(k,{dateStyle:'full'})}${no?'. '+t[no]:''}">${fmt(d)}</button>`}
  return `<div class="fchead"><div><h2>${new Intl.DateTimeFormat(loc,{month:'long',year:'numeric'}).format(fM)}</h2><small>${t.fMonth(fmt(c))}</small></div><b class="fcl">${t.fLeftIn(fmt(left))}</b><span class="fnav"><button type="button" data-f="prev" aria-label="${t.calPrev}">${CHEV}</button><button type="button" data-f="next" aria-label="${t.calNext}" ${y>now.getFullYear()||(y===now.getFullYear()&&m>=now.getMonth())?'disabled':''}>${CHEV}</button></span></div><div class="fcal">${h}</div>`;
}
function fListHtml(){
  const t=L(),made={};Object.values(fast.days).forEach(y=>made[y]=(made[y]||0)+1);
  const ys=[...new Set([...fast.list.filter(r=>r.n).map(r=>r.y),...Object.keys(made).map(Number)])].sort((a,b)=>b-a);
  return `<div class="flist"><h2>${t.fEach}</h2>${ys.map(y=>{const n=(fast.list.find(r=>r.y===y)||{n:0}).n,d=made[y]||0;return `<div class="fl${n?'':' fin'}" data-y="${y}"><span>${ramName(y)}${y?`<small>${dig(y)}</small>`:''}</span><span class="phbar"><i style="width:${d/(n+d)*100}%"></i></span><b>${n?t.fLeftIn(fmt(n)):CK+t.fDoneIn}</b></div>`}).join('')}</div>`;
}
function fSetHtml(){
  const t=L(),fresh=fFresh();
  const box=(id,n,lbl)=>`<span class="stp"><button type="button" class="sb" data-f="step" data-i="${id}" data-d="-1" tabindex="-1" aria-hidden="true" ${n?'':'disabled'}>−</button><input id="f-${id}" name="f-${id}" data-i="${id}" type="text" inputmode="numeric" maxlength="${id==='all'?4:2}" autocomplete="off" placeholder="${dig(0)}" value="${n?dig(n):''}" aria-label="${lbl}"><button type="button" class="sb" data-f="step" data-i="${id}" data-d="1" tabindex="-1" aria-hidden="true">+</button></span>`;
  return `<form class="setup fset" id="fForm" novalidate><div class="sethead"><h3 aria-level="2">${t.fSetH}</h3>${fresh?'':`<button type="button" data-f="close">${t.close}</button>`}</div><span class="seg fmode" role="radiogroup" aria-label="${t.fModeL}">${[[0,t.fByRam],[1,t.fByTot]].map(([n,x])=>`<button type="button" role="radio" aria-checked="${!!n===fSet.total}" data-f="mode" data-n="${n}">${x}</button>`).join('')}</span><p>${fSet.total?t.fSetT:t.fSetP}</p>
   ${fSet.total?`<div class="ftot">${box('all',fSum(),t.fTotal)}<span id="fCap">${t.fDayW(fSum())}</span></div>`:`<div class="frows">${fSet.rows.map((r,i)=>`<div class="frow"><span>${ramName(r.y)}${r.y?`<small>${dig(r.y)}</small>`:''}</span>${box(i,r.n,ramName(r.y))}<button type="button" class="rm" data-f="rm" data-i="${i}" aria-label="${t.fRm(ramName(r.y))}" title="${t.fRm(ramName(r.y))}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></button></div>`).join('')}</div><div class="frow fsum"><span class="fx"><span>${t.fSum}</span><b id="fSum">${fmt(fSum())}</b><span id="fSumW">${t.fDayW(fSum())}</span></span><i></i></div><button type="button" class="addrng" data-f="more">${t.fMore}</button>`}
   <div class="acts"><button type="submit" class="go" id="fSaveB" ${fresh&&!fSum()?'disabled':''}>${t.fSaveB}</button><button type="button" class="clr" data-f="clear" ${fSum()||fLeftN()?'':'disabled'}>${t.clearBtn}</button></div></form>`;
}
function fRender(force){
  const R=document.documentElement,on=view==='fast',t=L();
  document.querySelectorAll('#viewSw button').forEach(b=>b.setAttribute('aria-checked',b.dataset.view===view));
  if(!on){fWas=null;return}fNoYear();
  document.querySelector('header h1').textContent=t.fTitle;document.querySelector('header .sub[data-t=tag]').textContent=t.fTag;
  const fresh=fFresh();if(fresh&&!fSet)fOpen();
  if(!fM){const n=new Date();fM=new Date(n.getFullYear(),n.getMonth(),1)}
  const a=document.activeElement,box=$('fast'),had=a&&(box.contains(a)||$('fBar').contains(a))?a:null,typing=had&&had.tagName==='INPUT';
  if(typing&&!force)return; // don't lose a number being typed
  const key=had&&(had.id?'#'+had.id:['f','k','n','i','d'].filter(x=>had.dataset[x]!==undefined).map(x=>`[data-${x}="${had.dataset[x]}"]`).join(''));
  const left=fSet?fSum():fLeftN(),done=fDoneN(),pc=left+done?done/(left+done)*100:0,k=todayStr(),tOn=fast.days[k]!==undefined,no=noFast(k),phone=mqP.matches;
  const go=tOn?['done',t.fTodayDone]:no?['off',t.fNoToday]:!left?['off',t.fAllShort]:['',t.fBtn],note=no?t[no]:fPace();
  R.classList.toggle('ffresh',!!fSet);
  const undo=!fHist.length;
  if(phone){
    box.innerHTML=fSet?fRamHtml()+fSetHtml():`${fRamHtml()}
     <div class="fhero"><div><b>${fmt(left)}</b><span class="u"><b>${t.fUnit(left)}</b>${t.fToMake(left)}</span></div><div class="m"><b>${fmt(done)}</b><span>${t.fMade}</span></div><div class="phbar"><i style="width:${pc}%"></i></div></div>
     <div class="fcard">${fCalHtml()}<div class="fgoal"><div><b>${t.fGoal}</b><small>${t.phOf(fmt(fWeek()),fmt(fast.goal))}</small></div>${fGoalHtml()}</div><p class="fpace">${note}</p></div>
     <div class="fbtns"><button type="button" class="setbtn" data-f="set">${t.fSetB}</button><button type="button" class="resetbtn" data-f="reset">${t.fResetB}</button><button type="button" class="miss" data-f="miss">${t.fMiss}</button></div>`;
    $('fBar').innerHTML=`<button type="button" id="fGo" class="${go[0]}" data-f="today" ${go[0]?'disabled':''}>${go[0]==='off'?'':CK}<b>${go[1]}</b></button><button type="button" id="fBack" data-f="undo" aria-label="${t.undo}" ${undo?'disabled':''}>${$('phUndo').innerHTML}</button>`;
  }else{
    box.innerHTML=`<div class="total ftotal"><div><div class="fcnt"><div class="big">${fmt(left)}</div><b>${t.fUnit(left)}</b></div><div class="lbl">${t.fToMake(left)}</div></div><div><div class="strip"><i style="width:${pc}%;background:var(--green)"></i></div><div class="legend"><span>${t.fOf(fmt(done),fmt(left+done))}</span></div><div class="actrow"><div class="actbtns"><button type="button" class="setbtn" data-f="set" aria-expanded="${!!fSet}">${t.fSetB}</button><button type="button" class="resetbtn" data-f="reset" ${fresh?'disabled':''}>${t.fResetB}</button></div><p class="nowline">${$('nowLine').innerHTML}</p></div></div></div>
     ${fSet?fSetHtml():`<div class="fpanel"><b>${t.fGoal}</b>${fGoalHtml()}<span class="ftxt"><span>${t.fWeekU} <b>${t.phOf(fmt(fWeek()),fmt(fast.goal))}</b></span><span>${note}</span></span><span class="fact2"><button type="button" class="pray ${go[0]}" id="fGo" data-f="today" ${go[0]?'disabled':''}>${go[0]==='done'?CK:''}${go[1]}</button><button type="button" class="fmiss" data-f="miss">${t.fMiss}</button><button type="button" class="allundo" data-f="undo" ${undo?'disabled':''}>${UNDO}${t.undo}</button></span></div>
     <div class="fgrid"><div class="fcard">${fCalHtml()}</div><div class="fside">${fRamHtml()}${fListHtml()}</div></div>`}`;
    $('fBar').innerHTML='';
  }
  fMove();
  if(key){const e=document.querySelector(`#fast ${key}:not(:disabled),#fBar ${key}:not(:disabled)`)||(had.dataset.f&&document.querySelector('#fast [data-f=set],#fast h3'));if(e){e.focus({preventScroll:true});if(typing&&e.setSelectionRange)e.setSelectionRange(9,9)}}
}
// Same moves as on the prayers side: only what just changed is animated
let fWas=null;
const fCalm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const fAn=(el,frames,ms=300,delay=0)=>el&&!fCalm()?el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.2,.8,.2,1)',fill:delay?'backwards':'none'}):null;
function fMove(){
  const made={};Object.values(fast.days).forEach(y=>made[y]=(made[y]||0)+1);const part={};[...fast.list.map(r=>r.y),...Object.keys(made).map(Number)].forEach(y=>{const n=(fast.list.find(r=>r.y===y)||{n:0}).n,d=made[y]||0;part[y]=[n,n+d?d/(n+d)*100:0]});
  const left=fSet?fSum():fLeftN(),done=fDoneN(),now={left,done,pc:left+done?done/(left+done)*100:0,days:fast.days,part,goal:fast.goal,m:+fM,set:!!fSet,total:fSet&&fSet.total,rows:fSet?fSet.rows.map(r=>r.y):[],lang,phone:mqP.matches},was=fWas;fWas=now;
  if(!was||was.lang!==lang||was.phone!==now.phone||fCalm())return;
  const Q=x=>document.querySelector(x),x=document.documentElement.dir==='rtl'?-1:1,rise=[{opacity:0,transform:'translateY(14px) scale(.98)'},{opacity:1,transform:'none'}];
  if(was.set!==now.set){fAn(Q('.setup.fset'),rise,340);['.fhero','.fcard','.fbtns','.fpanel','.fside'].forEach((q,i)=>fAn(Q('#fast '+q),rise,320,i*35));
    // the calendar fills in day by day, from the first corner to the last
    if(!now.set)document.querySelectorAll('.fcal [data-k]').forEach(b=>{const i=[...b.parentNode.children].indexOf(b)-7,on=b.classList.contains('on');fAn(b,[{opacity:0,transform:`scale(${on?.3:.6})`},...(on?[{transform:'scale(1.12)',offset:.7}]:[]),{}],on?460:340,140+(i%7+Math.floor(i/7))*45)});
    fAn($('fBar'),[{opacity:0},{opacity:1}],260)}
  if(was.set&&now.set){
    if(was.total!==now.total){fAn(Q(now.total?'.ftot':'.frows'),[{opacity:0,transform:`translateX(${(now.total?28:-28)*x}px)`},{opacity:1,transform:'none'}],260);fAn(Q('.fmode [aria-checked=true]'),[{backgroundColor:'transparent'},{}],200)}
    else now.rows.forEach((y,i)=>{if(!was.rows.includes(y)){const el=document.querySelectorAll('.frows .frow')[i];fAn(el,[{opacity:0,transform:'translateY(-10px) scale(.97)'},{opacity:1,transform:'none'}],300)}});
  }
  if(now.set)return;
  if(was.m!==now.m)fAn(Q('.fcal'),[{opacity:0,transform:`translateX(${(now.m>was.m?30:-30)*x}px)`},{opacity:1,transform:'none'}],280);
  if(was.set)return;
  if(was.goal!==now.goal)fAn(Q('#fast [data-f=goal][aria-checked=true]'),[{backgroundColor:'transparent',transform:'scale(.9)'},{}],220);
  document.querySelectorAll('.fcal [data-k]').forEach(b=>{const k=b.dataset.k,a=was.days[k]!==undefined,c=now.days[k]!==undefined;if(a!==c)b.classList.add(c?'just':'back')});
  if(was.left!==now.left){const b=Q('.fhero>div>b,.ftotal .big');b.classList.add(now.left<was.left?'down':'up');b.dataset.hit=(now.left>was.left?'+':'−')+fmt(Math.abs(now.left-was.left))}
  if(was.done!==now.done){const m=Q('.fhero .m b');if(m)m.classList.add('bump')}
  if(was.pc!==now.pc)fAn(Q('.fhero .phbar i,.ftotal .strip i'),[{width:was.pc+'%'},{width:now.pc+'%'}],700,fLate);
  Object.keys(part).forEach(y=>{const a=was.part[y],c=part[y],row=Q(`.fl[data-y="${y}"]`);if(!a||!row)return;if(a[1]!==c[1])fAn(row.querySelector('.phbar i'),[{width:a[1]+'%'},{width:c[1]+'%'}],700,fLate);if(a[0]&&!c[0])row.classList.add('just')});
  const k=todayStr(),t0=was.days[k]!==undefined,t1=now.days[k]!==undefined;if(!t0&&t1)$('fGo').classList.add('just');
  if(now.left>was.left&&now.done===was.done){const b=Q('#fast [data-f=miss]');if(b)b.classList.add('go')}
}
// "I fasted a qadaa today": a crescent rises from the button and lands on today in the calendar.
// The day is saved at once; the calendar and the numbers show it when the crescent lands
let fLate=0;
const F_FLY=930;
function fFly(k){
  if(fCalm()){fMark(k);return}
  fM=null;const Q=x=>document.querySelector(x),texts=['.fhero>div>b','.ftotal .big','.fhero .m b','.fcl','.fchead small','.fgoal small','.ftxt b','.ftotal .legend'],old=texts.map(x=>Q(x)&&Q(x).innerHTML);
  const a=$('fGo').getBoundingClientRect();
  fLate=F_FLY;try{fMark(k,F_FLY+350)}finally{fLate=0}
  const day=Q(`.fcal [data-k="${k}"]`);if(!day||fast.days[k]===undefined)return;
  const held=texts.map((x,i)=>{const el=Q(x);if(!el||old[i]===null||el.innerHTML===old[i])return null;const html=el.innerHTML,cls=['down','bump'].filter(c=>el.classList.contains(c));el.classList.remove(...cls);el.innerHTML=old[i];return ()=>{el.innerHTML=html;el.classList.add(...cls)}}).filter(Boolean);
  day.classList.remove('on','just');
  const b=day.getBoundingClientRect(),x0=a.left+a.width/2,y0=a.top+a.height/2,x1=b.left+b.width/2,y1=b.top+b.height/2,cx=(x0+x1)/2,cy=Math.max(10,Math.min(y0,y1)-110),at=p=>[(1-p)**2*x0+2*(1-p)*p*cx+p*p*x1,(1-p)**2*y0+2*(1-p)*p*cy+p*p*y1];
  const box=document.createElement('div');box.className='ffly';box.setAttribute('aria-hidden','true');
  const add=(html,css)=>{const d=document.createElement('i');d.innerHTML=html;d.style.cssText=css;box.append(d);return d};
  for(let i=1;i<9;i++){const [x,y]=at(i/9),z=8+i%3*3;add(`<svg viewBox="0 0 24 24" width="${z}" height="${z}"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="#f0a818"/></svg>`,`left:${x-z/2}px;top:${y-z/2}px`).animate([{opacity:0,transform:'scale(0)'},{opacity:1,transform:'none',offset:.35},{opacity:0,transform:'translateY(12px) scale(.3)'}],{duration:750,delay:i*100,fill:'both'})}
  const moon=add('<svg viewBox="0 0 24 24" width="44" height="44"><path d="M15.5 3a9.3 9.3 0 1 0 6 14.2A7.8 7.8 0 0 1 15.5 3z" fill="#f6d98a" stroke="#c98d1c" stroke-width=".8"/></svg>','left:-22px;top:-22px');
  moon.animate(Array.from({length:25},(_,i)=>{const p=i/24,[x,y]=at(p);return {transform:`translate(${x}px,${y}px) rotate(${-50+p*50}deg) scale(${p<.35?.3+p*2.3:1.1-(p-.35)*.7})`,opacity:Math.min(1,p*6)}}),{duration:F_FLY,easing:'cubic-bezier(.45,.05,.55,1)',fill:'both'});
  document.body.append(box);
  setTimeout(()=>{moon.animate([{opacity:1},{opacity:0}],{duration:120,fill:'forwards'});if(day.isConnected){day.classList.add('on','just');held.forEach(f=>f())}},F_FLY);
  setTimeout(()=>box.remove(),F_FLY+800);
}
function fClick(e){
  const b=e.target.closest('[data-f]');if(!b||b.disabled)return;const f=b.dataset.f,k=todayStr();
  if(f==='today'){if(fast.days[k]===undefined)fFly(k)}
  else if(f==='day')fMark(b.dataset.k);
  else if(f==='undo')fUndo();
  else if(f==='miss')fMiss();
  else if(f==='goal'){const g=+b.dataset.n;if(g!==fast.goal)fDo({...fast,goal:g})}
  else if(f==='prev'||f==='next'){fM=new Date(fM.getFullYear(),fM.getMonth()+(f==='next'?1:-1),1);fRender()}
  else if(f==='set'){if(fSet){if(!fFresh())fLeave(fClose,b)}else{fOpen();render();scrollTo(0,0)}}
  else if(f==='close')fLeave(fClose,b);
  else if(f==='reset')fReset(b);
  else if(f==='more'){const has=y=>fSet.rows.some(r=>r.y===y);let y=lastRam();while(has(y))y--; // the newest one that isn't in the list
    fSet.rows=[...fSet.rows,{y,n:0}].sort((a,b)=>b.y-a.y);fRender()}
  else if(f==='rm'){const r=fSet.rows[+b.dataset.i],el=b.closest('.frow'),cut=()=>{if(!fSet||!fSet.rows.includes(r))return;fSet.rows=fSet.rows.filter(x=>x!==r);if(r.n)fSet.dirty=true;fRender();(document.querySelector('.fset .rm')||document.querySelector('.fset .addrng')).focus({preventScroll:true})};
    const h=el.offsetHeight,a=fAn(el,[{height:h+'px',opacity:1},{height:0,opacity:0,marginBottom:'-8px',transform:'scale(.96)'}],200);el.style.overflow='hidden';if(a)a.onfinish=cut;else cut()}
  else if(f==='clear')fClear(b);
  else if(f==='mode'){const v=b.dataset.n==='1';if(v===fSet.total)return;fSet.total=v;if(v)fSet.base=fSet.rows;fRender()}
}
const fVal=i=>i==='all'?fSum():fSet.rows[i].n;
// a Ramadan has 30 days at most
function fType(i,v){v=Math.min(v,i==='all'?F_MAX:30);if(i==='all'){fSet.rows=fSpread(fSet.base,v);$('fCap').textContent=L().fDayW(v)}else fSet.rows[i].n=v;fSet.dirty=true;document.querySelector(`.fset [data-i="${i}"][data-d="-1"]`).disabled=!v;const n=fSum();if($('fSum')){$('fSum').textContent=fmt(n);$('fSumW').textContent=L().fDayW(n)};$('fSaveB').disabled=!n&&fFresh();document.querySelector('.fset .clr').disabled=!n&&!fLeftN();const g=document.querySelector('.ftotal .big');if(g)g.textContent=fmt(n)}
// − and + count as soon as they are pressed, and repeat while held, like the ones on the prayers side.
// They are found again by their row each time, so a redraw in the middle of a press loses nothing
function fStep(id,by){
  const i=$('f-'+id);if(!fSet||!i)return false;const old=fVal(id),v=Math.max(0,old+by);fType(id,v);const x=fVal(id);if(x===old)return false;
  i.value=x?dig(x):'';fAn(i,[{},{transform:`translateY(${by>0?-4:4}px)`,offset:.4},{}],220);return true;
}
{let hold=0,rep=0;const stop=()=>{clearTimeout(hold);clearInterval(rep)};
 $('fast').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-f=step]');if(!b||b.disabled||e.button)return;e.preventDefault();stop();const id=b.dataset.i,by=+b.dataset.d;
  if(fStep(id,by))hold=setTimeout(()=>{rep=setInterval(()=>{if(!fStep(id,by))stop()},80)},450)});
 $('fast').addEventListener('mousedown',e=>{if(e.target.closest('.stp .sb'))e.preventDefault()}); // the outline doesn't jump to the button and away
 ['pointerup','pointercancel','blur'].forEach(k=>window.addEventListener(k,stop))}
$('fast').addEventListener('click',fClick);$('fBar').addEventListener('click',fClick);
$('fast').addEventListener('input',e=>{const i=e.target.dataset.i;if(i===undefined)return;const v=Math.max(0,parseInt(toLat(e.target.value).replace(/\D/g,''),10)||0);fType(i,v);const x=fVal(i);e.target.value=x?dig(x):''});
$('fast').addEventListener('focusin',e=>{if(e.target.tagName==='INPUT')setTimeout(()=>{try{e.target.select()}catch(x){}},0)});
$('fast').addEventListener('submit',e=>{e.preventDefault();if(document.activeElement)document.activeElement.blur();fSave()});
// computers: the Prayers / Fasting switch in the header
function setView(v){
  if(v===view)return;view=v;const R=document.documentElement;R.dataset.view=v;R.dataset.tab=v==='fast'?'fast':'home';
  hit(v==='fast'?'screen_fast':'screen_prayers');editing=null;setOpen=false;eachVals={};if(calcOpen)toggleCalc(false);else render();scrollTo(0,0);
  const x=(v==='fast'?1:-1)*(R.dir==='rtl'?-1:1)*36;['#fast','.total:not(.ftotal)','#today','#grid'].forEach(q=>{const el=document.querySelector(q);if(el.offsetWidth)fAn(el,[{opacity:0,transform:`translateX(${x}px)`},{opacity:1,transform:'none'}],260)});
}
$('viewSw').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b&&b.dataset.view!==view)(view==='fast'?fLeave:leaveSet)(()=>setView(b.dataset.view),b)});
{const _f=render;render=function(){_f();fRender()}}

// a page left open past midnight starts the new day by itself: the goal goes back to not done
let dayShown=todayStr();
function newDay(){if(!loaded||editing||PH.edit||todayStr()===dayShown)return;if(fM&&ds(fM).slice(0,7)===dayShown.slice(0,7))fM=null;dayShown=todayStr();render()} // a number being typed is kept; the day changes right after
setInterval(newDay,1000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')newDay()});

// a crescent, stars and a doaa when today's goal is reached, by the goal button or prayer by prayer
let cheerWas=null,cheerTap=-1e9;
['click','submit'].forEach(k=>document.addEventListener(k,()=>cheerTap=performance.now(),true));
function cheerCheck(){
  const n=P.reduce((a,p)=>a+(+tdy().applied[p]||0),0),now={day:todayStr(),done:loaded&&goalProg().done,n},was=cheerWas;cheerWas=now;
  if(was&&was.day===now.day&&!was.done&&now.done&&now.n>was.n&&performance.now()-cheerTap<800){hit('goal_done');requestAnimationFrame(()=>cheer())} // not on load, on sync or when only the goal changes
  if(was&&was.done&&!now.done)document.querySelector('.cheer')?.remove(); // undone while it plays
}
// no buttons by keyboard either while it plays
['keydown','keyup'].forEach(k=>document.addEventListener(k,e=>{if(['Enter',' ','Tab'].includes(e.key)&&document.querySelector('.cheer')){e.preventDefault();e.stopPropagation()}},true));
function cheer(line=''){ // line: what was finished, under the doaa // the whole screen dims, and the scene plays in the middle of it
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if($('goalBtn').offsetWidth){$('goalBtn').classList.add('go');setTimeout(()=>$('goalBtn').classList.remove('go'),1100)}
  document.querySelector('.cheer')?.remove();
  const W=innerWidth,H=innerHeight,box=document.createElement('div');
  box.className='cheer';box.setAttribute('aria-hidden','true');
  const x=W/2,y=H/2-56, // y is the moon's middle; the words are below it
    ease='cubic-bezier(.2,.8,.2,1)',add=(c,html,css)=>{const d=document.createElement('div');d.className=c;d.innerHTML=html;d.style.cssText=css;box.append(d);return d},
    go=(d,frames,duration,delay)=>d.animate(frames.map(f=>({easing:ease,...f})),{duration,delay,fill:'both'});
  document.body.append(box);
  go(add('sky','',''),[{opacity:0},{opacity:1,offset:.14},{opacity:1,offset:.86},{opacity:0}],3500,100);
  go(add('moon','<svg viewBox="0 0 60 60"><path d="M37 8a22 22 0 1 0 14 31A18.5 18.5 0 0 1 37 8z" fill="#fff0bd"/></svg>',`left:${x-65}px;top:${y-65}px`),
    [{opacity:0,transform:`translateY(${Math.min(260,H-y)}px) rotate(-30deg)`},{opacity:1,offset:.12},{opacity:1,transform:'none',offset:.36},{opacity:1,transform:'none',offset:.87},{opacity:0,transform:'translateY(-14px)'}],3400,150);
  const wide=Math.min(1.6,Math.max(1,W/620));
  [[-130,-70,20],[-85,-115,13],[-20,-98,16],[70,-110,22],[128,-50,14],[-140,20,13],[140,38,20],[-104,62,14],[104,82,13],[96,-8,12],[-78,-22,11],[-152,104,14],[150,130,16]].forEach(([a,b,s],i)=>{
    const d=add('','<svg viewBox="-10 -10 20 20"><path d="M0-10Q1.4-1.4 10 0Q1.4 1.4 0 10Q-1.4 1.4-10 0Q-1.4-1.4 0-10Z" fill="currentColor"/></svg>',`left:${x+a*wide-s/2}px;top:${y+b-s/2}px;width:${s}px;height:${s}px;color:${i%3?'#fff3cf':'#ffc94d'}`);
    d.animate([{opacity:0,transform:'scale(0) rotate(-40deg)'},{opacity:1,transform:'none',offset:.4},{opacity:0,transform:'scale(0) rotate(40deg)'}],{duration:1250,delay:800+i*110,easing:'ease-in-out',fill:'both'})});
  const say=add('doaa','تقبّل الله',`top:${y+66}px`);say.lang='ar';
  say.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0)'}],{duration:900,delay:950,easing:'ease-in-out',fill:'both'});
  say.animate([{backgroundPosition:'100% 0'},{backgroundPosition:'0 0'}],{duration:1100,delay:1650,easing:'ease-in-out',fill:'both'});
  const means=add('means','May Allah accept',`top:${y+152}px`);means.lang='en';go(means,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],450,1550);
  const did=line&&add('did',esc(line),`top:${y+188}px`);if(did)go(did,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],450,1750);
  [say,means,did].forEach(d=>d&&d.animate([{opacity:1},{opacity:0}],{duration:400,delay:3150,fill:'forwards'}));
  setTimeout(()=>box.remove(),3700);
}
// Drawing replaces the buttons, so give the focus back to the same one (or to its count when it can't be pressed any more)
function keepFocus(draw){
  const a=document.activeElement,box=a&&a.closest('#grid,#ph'),d=box&&{...a.dataset},ed=box&&a.closest('.edit');
  draw();
  if(!box||document.contains(a)||(document.activeElement&&document.activeElement!==document.body))return;
  const p=d.p||(ed&&ed.dataset.p),q=[];
  if(box.id==='grid'){if(!ed&&d.act)q.push(`[data-act="${d.act}"][data-p="${p}"]:not(.num)`);if(!ed||!mqP.matches)q.push('#n-'+p)}
  else if(d.phAct){q.push(`[data-ph-act="${d.phAct}"]${p?`[data-p="${p}"]`:''}${d.n?`[data-n="${d.n}"]`:''}`);if(p)q.push(`[data-ph-act=edit][data-p="${p}"]`)}
  for(const x of q){const e=box.querySelector(x);if(e&&!e.disabled){e.focus({preventScroll:true});return}}
}
{const _d=drawTimes;drawTimes=()=>keepFocus(_d)}
const _render=render;render=function(){keepFocus(_render);ui();cheerCheck();const k=$('sync').dataset.k;if(k&&!$('sync').hidden)$('sync').textContent=L()[k]};
render();
if(performance.getEntriesByType('navigation')[0]?.type!=='reload'&&!/access_token|error/.test(location.hash))hit('open'); // a new visit, not a reload or the way back from Google
afterRedirect().then(done=>{if(!done&&G&&G.email){if(tokenOk())sync(true);else silent()}});
}
