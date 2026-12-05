// tab|group|name|sets|reps or duration|optional|rest|instruction|cue|fault|pose
const raw=`daily|Ankle mobility|Ankle CARs|1|5 each direction each ankle|0|0|Sit and circle each ankle slowly through comfortable range.|Keep knee still.|Moving entire leg.|ankle
daily|Ankle mobility|Half-kneeling ankle rocks|1|10 each + 20 sec hold|0|0|Kneel with one foot forward; move knee over toes with heel down.|Maintain tripod foot.|Heel lifting.|lunge
daily|Ankle mobility|Deep squat shifts|1|8 each side|1|0|Hold support in a comfortable squat and shift side to side.|Heels grounded.|Forcing depth.|squat
daily|Ankle mobility|Straight-knee calf stretch|1|30 sec each|1|0|Face wall, step back and keep rear knee straight and heel down.|Toes forward.|Turning foot out.|calf
daily|Ankle mobility|Bent-knee soleus stretch|1|30 sec each|1|0|Face wall, bend rear knee while keeping heel down.|Feel lower calf.|Heel lifting.|lunge
daily|Hip mobility|90/90 hip switches|1|6 each side|0|0|Sit with knees bent and rotate both knees from side to side.|Move from hips.|Forcing knees.|sit
daily|Hip mobility|Adductor rock-backs|1|8 each side|0|0|On hands and knees extend one leg sideways and rock hips back.|Long spine.|Rounding back.|quad
daily|Hip mobility|Seated pelvic tilts|2|10|0|0|Sit on bench and roll pelvis forward and backward over sitting bones.|Keep shoulders quiet.|Moving only chest.|bench
daily|Hip mobility|Seated good mornings|2|10|0|0|Sit on bench and hinge forward at hips; gradually straighten legs as tolerated.|Rotate over sitting bones.|Lumbar rounding.|hinge
daily|Hip mobility|Active straight-leg raises|1|8 each side|0|0|Lie supine and lift one straight leg while other stays down.|Pelvis still.|Bending knee.|raise
daily|Hip mobility|Couch stretch|1|45–60 sec each|1|0|Kneel with rear shin supported against wall and squeeze rear glute.|Ribs down.|Arching back.|lunge
daily|Hip mobility|World’s greatest stretch|1|3 each side|1|0|Take a supported deep lunge and rotate upper torso toward front leg.|Rotate upper back.|Forcing range.|lunge
daily|Hip mobility|Figure-four stretch|1|30 sec each|1|0|Sit and cross ankle over opposite thigh; gently hinge.|Relax knee.|Pressing knee down.|bench
daily|Hip mobility|Dowel hip hinge|2|8|1|0|Hold dowel along spine touching head, upper back and sacrum; hinge.|Hips back.|Losing contact.|standhinge
daily|Rowing technique|Body swing only|1|10 strokes|0|0|With legs and arms straight pivot torso from hips.|Long spine.|Bending knees.|row
daily|Rowing technique|Arms and body only|1|10 strokes|0|0|Keep legs extended; hands away then hinge forward.|Hands then body.|Early knees.|row
daily|Rowing technique|Rock-over pause|1|10 strokes|0|0|Pause two seconds at body-over before knee bend.|Set angle.|Rushing slide.|row
daily|Rowing technique|Quarter slide|1|10 strokes|0|0|Set body angle then use quarter slide.|Hold angle.|Extra reach.|rowquarter
daily|Rowing technique|Half slide|1|10 strokes|0|0|Set body angle then use half slide.|Smooth recovery.|Extra spinal reach.|rowhalf
daily|Rowing technique|Full strokes|1|20 strokes|0|0|Integrate sequence at 16–18 spm.|Hands, body, slide.|Rushing recovery.|rowhalf
power|Explosive power|Countermovement jumps|3|3|0|60|Dip shallowly, jump vertically, land softly and reset.|Explode upward.|Painful landing; omit if ankle hurts.|squat
power|Explosive power|High-hang clean/snatch pulls|4|3|0|120|From high hang drive through floor and extend vertically with light manageable load.|Finish tall.|Thrusting bar forward.|standhinge
power|Explosive power|Russian kettlebell swings|3|6|0|90|Hinge then snap hips to extension; bell floats to chest height.|Fast hips, relaxed arms.|Squatting or lifting with arms.|standhinge
power|Explosive power|Barbell hip thrusts|3|6|1|90|Support upper back on bench; drive hips up and lower slowly.|Finish with glutes.|Lumbar hyperextension.|bridge
power|Ankle strength|Single-leg calf raises|3|8–12 each|0|0|Use support; rise 2 seconds and lower 3 seconds.|Rise vertically.|Rolling ankle.|calf
power|Ankle strength|Bent-knee calf raises|3|12–15|0|0|Sit with dumbbell on thigh near knee and raise heel.|Controlled range.|Bouncing.|bench
control|Gymnastics|Pike compression lifts|3|8|0|0|Sit legs straight and lift heels without leaning back; one leg if needed.|Thighs toward torso.|Leaning back.|pike
control|Gymnastics|Fast alternating leg raises|3|6 each|1|0|Lie supine, lift one straight leg quickly and lower slowly.|Stable pelvis.|Arching back.|raise
control|Gymnastics|Hollow-to-arch transitions|3|6|0|0|Roll between supine hollow and prone arch with controlled tension.|Change shape as unit.|Excessive lumbar arch.|hollow
control|Gymnastics|Controlled beat swings|3|6–8|0|0|Hang with active shoulders and alternate small hollow and arch shapes.|Rhythm before amplitude.|Painful shoulders or large uncontrolled kip.|hang
control|Gymnastics|Kipping knee raises|3|5|1|0|Use small kip and bring knees up rapidly; return smoothly.|Coordinate hips and shoulders.|Uncontrolled swing.|hangknee
control|Core stability|Dead bugs|2|6 each|0|0|Lie supine and extend opposite arm and leg slowly.|Ribs down.|Back arching.|deadbug
control|Core stability|Bird dogs|2|6 each + 3 sec hold|1|0|On hands and knees extend opposite limbs.|Reach long.|Pelvic rotation.|bird
control|Core stability|Side plank|2|30 sec each|1|0|Support on forearm and feet, lift hips; bend knees if needed.|Lift underside waist.|Sagging hips.|side
control|Ankle stability|Tibialis raises|2|15–20|0|0|Lean against wall with heels down and lift toes.|Controlled range.|Rocking body.|calf
control|Ankle stability|Single-leg clock reaches|2|5 each|0|0|Balance on one leg and reach other foot in different directions.|Knee tracks toes.|Foot collapsing.|balance`;
const defaults=raw.split('\n').map((l,i)=>{let [tab,group,name,sets,reps,opt,rest,instruction,cue,fault,pose]=l.split('|');return {id:'e'+i,tab,group,name,sets:+sets,reps,optional:opt==='1',rest:+rest,instruction,cue,fault,pose,weight:'',notes:'',disabled:false,fullReps:i>=14&&i<=19?(i===19?'30 strokes':'20 strokes'):''}});
