નવું (v1.4.5):
- Register PDF માં સ્ટેમ્પ ઈમેજ (અને રિક્વેસ્ટ સાથેની ઈમેજ) પ્રિન્ટ થાય છે; ઘણી ઈમેજ હોય તો પેજ આપમેળે બદલાય.
- બધા બટનમાં એક જ ફોન્ટ/સાઇઝ અને iPhone જેવો ગ્લાસ ઇફેક્ટ.

નવું (v1.4.5):
- Register PDF માં હવે દરેક એન્ટ્રીની નીચે સ્ટેમ્પની ઈમેજ પણ છપાય છે.
- બધા બટન સરખા ફોન્ટ/સાઇઝના અને સાદા (flat) રંગના; iPhone જેવી glass/gradient/blur અસર કાઢી નાખી.

નવું (v1.4.4): બધા ફોનમાં Drive દ્વારા ડેટા સિંક
- drive_script/DriveBackup.gs ને script.google.com માં paste કરી નવું Version Deploy કરો (URL એ જ રહેશે). એપમાં URL પહેલેથી મૂકેલી છે.
- કોઈ પણ ફોનમાં Stamp/Entry/Payment/Delete કરો તો થોડી સેકન્ડમાં Drive માં જાય અને બીજા ફોનમાં ~40 સેકન્ડમાં (અથવા એપ ખોલતાં) દેખાય.
- Drive માં એક જ ફાઈલ Rudraksh_Backup.json.

નવું (v1.4.3):
- સ્પ્લેશ સ્ક્રીન ફિક્સ: લોગો હવે બરાબર દેખાય છે અને એનિમેશન પછી હેડરના લોગોમાં સેટ થાય છે.
- બિલમાં લોગો/ઈમેજ હવે આવે છે (જૂનો logo-image ક્લાસ હવે હેડરમાં નહોતો).
- Add Stamp (Save) પછી તરત Home (Dashboard) ખૂલે છે.
- Save / Submit / Backup / Restore / Payment Paid વગેરે પછી મેસેજ કે પોપઅપ નહીં; ફક્ત ઉપર જમણા ખૂણે લીલી લાઈટ blink થાય છે. (ભૂલ હોય તો જ લાલ મેસેજ આવે.)
- Customers પેજ: Payment Details કાઢી નાખ્યા. પેમેન્ટ બાકી હોય તે Customer નું નામ લાલ, બાકીના બધા લીલા.

નવું (v1.4):
- Dashboard ની દરેક ટાઇલ ડ્રોપડાઉનની જેમ નીચે ખૂલે (બીજા પેજ પર ન જાય).
- Pending અને Register ટેબ કાઢી નાખ્યા (Dashboard ડ્રોપડાઉન અને Customers માં બધું છે). હવે 4 ટેબ: Dashboard, New Entry, Payment, Customers.
- ડિઝાઇન બ્રાઉન (વાદળી/પીળો નહીં). હેડિંગ: Rudraksh Xerox / Stamp Register.
- સ્ક્રીન પહોળાઈ મુજબ આખી એપ આપમેળે મોટી/નાની થાય.

નવું (v1.3 – S25 Ultra ફિટ):
- બધા બટન સરખા માપના, કપાય નહીં તેવી 2-કોલમ ગ્રીડ; Customers ની Previous Stamps હવે સાફ કાર્ડ.
- Customer ની અંદર સ્ટેમ્પ ઉમેરવાને બદલે New Entry માં "Existing customer" સર્ચ કરીને પસંદ કરો.
- Completed સ્ટેમ્પ ફરી Pending માં: Register માં "To Pending", Customer history અને Dashboard માં પણ.
- Payment સ્પષ્ટ: Payment Pending / Paid / "Amount ₹.. billed when stamp is completed".
- Dashboard ની ટાઇલ દબાવો તો તે ટેબ ખૂલે.
- Backup ની જગ્યાએ Sync: Last sync દેખાય, 2 દિવસ થાય તો ચેતવણી.
- PDF / Print A4: મોટી વિગત હોય તો 2 પેજમાં, @page A4.

નવું (v1.2 – TB Tracker સ્ટાઇલ):
- TB Tracker જેવી ડિઝાઇન: વાદળી હેડર (તારીખ/સમય સાથે), પીળું હીરો બેનર, કલર ટાઇલ્સ, 6 ટેબનું નીચેનું નેવિગેશન, નવા બટન.
- Dashboard: Stamp Pending, Stamp Completed, Payment Pending (₹), Payment Received (₹), Customers, Today's Entries, This Month Billed, Total Billed. ટાઇલ દબાવો તો નીચે યાદી ખૂલે; ઉપર Customer સર્ચ.
- Pending ટેબ: બાકી સ્ટેમ્પની યાદી + સર્ચ.
- Payment ટેબ: Pending / Received / All, Bill-wise / Customer-wise, Receive (Cash / UPI / Bank / Cheque / Other + reference), Receive All, Mark Unpaid, WhatsApp પેમેન્ટ રિમાઇન્ડર, Method-wise કુલ રકમ.
- જૂનો ડેટા અને Backup/Restore પહેલાની જેમ જ ચાલે છે (ડેટા બદલાયો નથી).

RUDRAKSH STAMP REGISTER - ANDROID APK PROJECT (v1.1, Professional UI)
=====================================================================

APK બનાવવાની રીત (GitHub):
1. આ ZIP Extract કરો.
2. અંદરની બધી files અને folders (".github" ફોલ્ડર સહિત) GitHub repository ના root માં upload કરો.
3. GitHub માં Actions tab ખોલો -> "Build Rudraksh Stamp Register APK" -> Run workflow.
4. 5-10 મિનિટ પછી build પૂરું થાય એટલે નીચે Artifacts માંથી "Rudraksh-Stamp-Register-debug-apk" download કરો.
5. ZIP Extract કરો -> app-debug.apk ફોનમાં install કરો (Unknown sources ની પરવાનગી આપવી પડશે).

નવું શું છે:
- પ્રોફેશનલ ફોન ડિઝાઇન: ઉપર એપ બાર, નીચે નેવિગેશન (New Entry / Customers / Register), કાર્ડ, સરખા બટન, બોટમ-શીટ ડાયલોગ.
- WhatsApp: બટન દબાવતા ગ્રાહકના નંબરની ચેટમાં બિલ PDF attach થઈને અને મેસેજ સાથે ખૂલે છે; ફક્ત Send દબાવવાનું.
- PDF / બિલ ફોનના Documents/Rudraksh Stamp ફોલ્ડરમાં સેવ થાય છે.
- Backup: ફાઈલ Documents/Rudraksh Stamp માં સેવ થાય છે અને Share (Drive / WhatsApp) ખૂલે છે. Restore: ઉપર ડાબેના database આઇકનથી.
- PDF લાઇબ્રેરી એપમાં જ bundle થાય છે, એટલે ઇન્ટરનેટ વગર પણ PDF બને છે.
- Android Back બટન: ડાયલોગ બંધ કરે, પાછળ જાય, છેલ્લે એપ બંધ કરે.
- ફોટો અપલોડ કરવાની દરેક જગ્યાએ "Take photo" બટન: ફોનના કેમેરાથી સીધો ફોટો પાડીને ઉમેરી શકાય. (પહેલી વાર કેમેરાની પરવાનગી પૂછે ત્યારે Allow કરવું.)
- નવું App Icon (રુદ્રાક્ષ) અને સાફ launch screen.

નોંધ:
- આ Debug APK છે. Play Store માટે signed release APK/AAB અલગથી બનાવવું પડશે.
- જૂની (Windows/બ્રાઉઝર) એપનો ડેટા ફોનમાં આપમેળે આવતો નથી: જૂની એપમાં Backup લો અને ફોનની એપમાં Restore કરો.
- WhatsApp અને WhatsApp Business બંને ચાલે છે. WhatsApp install ન હોય તો Share sheet ખૂલે છે.

ફાઈલો:
- www/index.html : એપ (HTML/JS/CSS)
- native/ : WhatsApp સીધી ચેટ ખોલવાનો Android કોડ (build વખતે આપમેળે ઉમેરાય છે)
- resources/android/ : App icon અને splash
- package.json, capacitor.config.json : Capacitor settings
- .github/workflows/main.yml : APK build workflow
