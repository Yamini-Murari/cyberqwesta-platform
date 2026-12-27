const allScenarios = [
    // --- PHISHING / FAKE MESSAGES (Spotting Fake Messages - 📧) ---
    // Q1 (Easy)
    { type: "PHISHING", title: "Free Gift Offer", difficulty: "Easy", icon: "📧",
      desc: "You get a text message saying: 'Congratulations! You won a free smartphone! Click this link to claim it.' What is the safest action?",
      options: [
        { text: "Delete the message. You cannot win a prize for a contest you never joined.", isCorrect: true, reason: "Scammers try to get you excited with free gifts so you click links that steal your details.", lesson: "Free gifts from unknown senders are almost always fake traps." },
        { text: "Click the link to claim your gift immediately.", isCorrect: false, reason: "The link will open a dangerous page designed to steal your passwords or install bad files.", lesson: "Never click links from unknown senders." },
        { text: "Forward it to your friends so they can win too.", isCorrect: false, reason: "This spreads the scam to your friends, putting their safety at risk.", lesson: "Delete fake links to keep others safe." }
      ]
    },
    // Q2 (Easy)
    { type: "PHISHING", title: "Account Blocked Alert", difficulty: "Easy", icon: "📧",
      desc: "A text message claims: 'Your bank account is locked! Click this link to verify your identity right now.' Should you click it?",
      options: [
        { text: "No. Call your bank using their official phone number to check.", isCorrect: true, reason: "Real banks never threaten to block you via text messages or ask for account codes via web links.", lesson: "Always check with your bank directly using their official number." },
        { text: "Yes. Click the link to prevent your card from blocking.", isCorrect: false, reason: "This links to a fake website that copies your bank login password.", lesson: "Fake warnings try to panic you into acting quickly." }
      ]
    },
    // Q3 (Easy)
    { type: "PHISHING", title: "Unknown Sender Discount", difficulty: "Easy", icon: "📧",
      desc: "An unknown email sender sends a link: 'Get a 95% discount coupon for grocery shopping by clicking here!' What do you do?",
      options: [
        { text: "Delete the email. Do not open the link.", isCorrect: true, reason: "Unknown senders use huge discounts to lure you into typing credit card details.", lesson: "Protect your card details from unknown senders." },
        { text: "Click the link and fill out the form to save money.", isCorrect: false, reason: "You will not get any discount, and scammers will steal your financial codes.", lesson: "Verify the sender before opening links." }
      ]
    },
    // Q4 (Medium)
    { type: "PHISHING", title: "Video Subscription Billing", difficulty: "Medium", icon: "📧",
      desc: "You get an email claiming: 'Your streaming subscription payment failed. Click here to verify your payment card.' The email address ends in '@gmail-support.com'. Is it safe?",
      options: [
        { text: "No. The email address is suspicious. Real services send emails from their official company domain, not random addresses.", isCorrect: true, reason: "Scammers make email addresses that look official to fool you into sharing payment cards.", lesson: "Double-check the sender's full email address." },
        { text: "Yes. Click the link to update your billing details and keep watching.", isCorrect: false, reason: "This allows scammers to capture your card numbers directly.", lesson: "Update your card details only inside the official app." }
      ]
    },
    // Q5 (Medium)
    { type: "PHISHING", title: "Refund Verification Link", difficulty: "Medium", icon: "📧",
      desc: "An email states: 'You are eligible for a tax refund of Rs. 4,500. Click this link to enter your bank details to claim it.' What should you do?",
      options: [
        { text: "Close the email and check the official government tax portal directly.", isCorrect: true, reason: "Government offices do not ask for bank details through random email links.", lesson: "Check official portals directly rather than using email links." },
        { text: "Click the link and log in to your bank account to receive the money.", isCorrect: false, reason: "The link takes you to a fake bank screen to record your login password.", lesson: "Never enter bank passwords on pages opened from emails." }
      ]
    },
    // Q6 (Medium)
    { type: "PHISHING", title: "Courier Address Verification", difficulty: "Medium", icon: "📧",
      desc: "A text says: 'Your courier package is on hold because of an incomplete home address. Click here to update it.' You are expecting a package. What do you do?",
      options: [
        { text: "Check your order page inside the official app you bought the item from.", isCorrect: true, reason: "Scammers send these alerts knowing many people are expecting online deliveries.", lesson: "Verify order status only inside official shopping apps." },
        { text: "Click the link and type in your address and phone number.", isCorrect: false, reason: "This gives scammers your contact details to targets you with voice call tricks.", lesson: "Treat unexpected delivery alerts with suspicion." }
      ]
    },
    // Q7 (Medium)
    { type: "PHISHING", title: "Famous Brand Sale Link", difficulty: "Medium", icon: "📧",
      desc: "A message on WhatsApp shows a link to a shoe brand selling products for only Rs. 200. The web address shows 'brand-deals-shop.xyz'. What should you do?",
      options: [
        { text: "Do not buy. The address is strange and does not match the official brand website.", isCorrect: true, reason: "Fake shop pages use slightly altered website names to look legitimate and take card details.", lesson: "Look closely at the website name before buying." },
        { text: "Buy the shoes quickly before the sale ends.", isCorrect: false, reason: "You will lose your money and receive nothing in return.", lesson: "Extremely low prices are a major warning sign." }
      ]
    },
    // Q8 (Hard)
    { type: "PHISHING", title: "Aadhaar Card Link Alert", difficulty: "Hard", icon: "📧",
      desc: "An urgent message warns: 'Link your Aadhaar card with your phone number within 24 hours to prevent disconnection! Click this link to register.' How do you react?",
      options: [
        { text: "Do not click. Go to an official government center or check your mobile operator's official store.", isCorrect: true, reason: "Urgent threats are scam tools used to prevent you from taking time to think clearly.", lesson: "Do not let urgent deadlines pressure you." },
        { text: "Click the link and submit your Aadhaar number to avoid disconnection.", isCorrect: false, reason: "Scammers will steal your identification numbers to lock you out of other accounts.", lesson: "Never share identity proofs via SMS links." }
      ]
    },
    // Q9 (Hard)
    { type: "PHISHING", title: "Electricity Bill Warning Link", difficulty: "Hard", icon: "📧",
      desc: "A warning text says your home utility power will be disconnected tonight due to unpaid dues. It provides a link to pay. What is the safest route?",
      options: [
        { text: "Check your physical bill copy or log in to the official electricity board website.", isCorrect: true, reason: "Utility companies do not disconnect power using sudden texts with unverified links.", lesson: "Verify bill payments only through official avenues." },
        { text: "Click the link and make the payment to keep the lights on.", isCorrect: false, reason: "Your money will go directly to a thief, and you will still owe the actual bill.", lesson: "Avoid using links sent in warning texts." }
      ]
    },
    // Q10 (Hard)
    { type: "PHISHING", title: "Social Profile Security Threat", difficulty: "Hard", icon: "📧",
      desc: "You receive a notification: 'Someone tried to log in to your account from another city! Click here to secure your profile.' What should you do?",
      options: [
        { text: "Do not click. Open the official social media app directly and check your active login sessions.", isCorrect: true, reason: "Scammers create fake security alerts to trick you into entering your account credentials.", lesson: "Check account settings directly inside the official app." },
        { text: "Click the link and type your username and password to log in.", isCorrect: false, reason: "You will hand over your password to a hacker, losing access to your profile.", lesson: "Never log in through external links." }
      ]
    },

    // --- UPI / SAFE MONEY PAYMENTS (Safe Money Payments - 💸) ---
    // Q1 (Easy)
    { type: "UPI", title: "Scanning to Receive Money", difficulty: "Easy", icon: "💸",
      desc: "Someone wants to send you money for selling a used table and asks you to scan a QR code they sent. Should you scan it?",
      options: [
        { text: "No. You only scan codes to send money, never to receive it.", isCorrect: true, reason: "Scanning a QR code is an instruction to pull money out of your account.", lesson: "Never scan a QR code to receive a payment." },
        { text: "Yes. Scan the code to accept the money.", isCorrect: false, reason: "Scanning and entering your code will transfer your money to the sender instantly.", lesson: "Do not scan codes when selling items online." }
      ]
    },
    // Q2 (Easy)
    { type: "UPI", title: "Payment Request Notification", difficulty: "Easy", icon: "💸",
      desc: "You get a pop-up request on your payment app asking you to approve Rs. 2,000 from an unknown sender. What do you do?",
      options: [
        { text: "Decline and block the request immediately.", isCorrect: true, reason: "Approving requests transfers money from your account to theirs.", lesson: "Always decline unexpected payment requests." },
        { text: "Approve it to see if it is a gift from someone.", isCorrect: false, reason: "You will lose Rs. 2,000 immediately from your account.", lesson: "Unknown requests are always traps." }
      ]
    },
    // Q3 (Easy)
    { type: "UPI", title: "PIN Code Privacy", difficulty: "Easy", icon: "💸",
      desc: "A shop assistant asks you to tell them your secret PIN code so they can type it into the payment machine for you. Should you?",
      options: [
        { text: "No. Never tell your PIN code to anyone. Always type it yourself privately.", isCorrect: true, reason: "Your secret code gives complete access to your funds. Sharing it is highly unsafe.", lesson: "Your PIN code must remain a secret." },
        { text: "Tell them the code so the payment goes through faster.", isCorrect: false, reason: "The helper or bystanders can note down your code and take money later.", lesson: "Prioritize safety over speed." }
      ]
    },
    // Q4 (Medium)
    { type: "UPI", title: "Earning Card Reward PIN", difficulty: "Medium", icon: "💸",
      desc: "An app scratch card says: 'Claim your cash reward of Rs. 500! Type your secret PIN code to claim it now.' What should you do?",
      options: [
        { text: "Close the scratch card. You never need to enter a PIN to receive a prize.", isCorrect: true, reason: "Prizes are sent directly to bank accounts; entering a PIN is only for sending money.", lesson: "Secret PINs are never required to receive money." },
        { text: "Type your PIN to claim the cash prize.", isCorrect: false, reason: "Typing the code authorizes a debit, transferring your money out.", lesson: "Watch out for fake reward pages." }
      ]
    },
    // Q5 (Medium)
    { type: "UPI", title: "Online Buyer PIN Request", difficulty: "Medium", icon: "💸",
      desc: "You are selling an item. The buyer sends a message: 'I have sent the payment. Just enter your PIN to authorize the receipt.' How do you react?",
      options: [
        { text: "Decline the request. Do not enter any PIN codes.", isCorrect: true, reason: "Entering your PIN code tells the bank to transfer money to the buyer instead of receiving it.", lesson: "Do not enter passwords when receiving payments." },
        { text: "Enter your PIN to verify the transaction details.", isCorrect: false, reason: "Scammers use this trick to drain money from online sellers.", lesson: "Verify the payment status inside your bank balance page." }
      ]
    },
    // Q6 (Medium)
    { type: "UPI", title: "Payment Help Search", difficulty: "Medium", icon: "💸",
      desc: "Your transaction failed. You search for customer support online and find a helpline number. The agent asks you to download a screen-sharing app to help. Should you?",
      options: [
        { text: "No. Hang up. Real customer service agents never ask you to install screen-sharing apps.", isCorrect: true, reason: "Screen-sharing apps allow scammers to see your screen, including passwords and bank codes.", lesson: "Never install apps on instructions from phone callers." },
        { text: "Download the app so they can guide you through the process.", isCorrect: false, reason: "Scammers will watch you log in and steal your bank account details.", lesson: "Only use help features built inside the official app." }
      ]
    },
    // Q7 (Medium)
    { type: "UPI", title: "Receiver Name Check", difficulty: "Medium", icon: "💸",
      desc: "You want to send money to your friend Rahul. When you type his number, the app shows the name 'Kumar Trades'. What is the safest step?",
      options: [
        { text: "Stop the payment. Call your friend to check their registered payment name.", isCorrect: true, reason: "Typing errors or recycled phone numbers can cause money to go to the wrong person.", lesson: "Always verify the receiver's name before sending." },
        { text: "Proceed with the payment anyway because the number is correct.", isCorrect: false, reason: "The money will go to a stranger's account, and it is very hard to recover.", lesson: "Different names are an immediate stop signal." }
      ]
    },
    // Q8 (Hard)
    { type: "UPI", title: "Sticker Over QR Code", difficulty: "Hard", icon: "💸",
      desc: "You are paying at a grocery store and notice a new paper QR code sticker is pasted directly over the store's original printed metal code plate. What do you do?",
      options: [
        { text: "Ask the store owner to confirm the correct code before scanning.", isCorrect: true, reason: "Scammers sometimes stick their own QR codes over store codes to redirect payments.", lesson: "Look for physical changes on payment signs." },
        { text: "Scan and pay anyway since it is pasted on the counter.", isCorrect: false, reason: "Your money will go directly to a scammer instead of the shop owner.", lesson: "Double-check suspicious code stickers." }
      ]
    },
    // Q9 (Hard)
    { type: "UPI", title: "Accidental Transfer Call", difficulty: "Hard", icon: "💸",
      desc: "A stranger calls saying: 'I sent Rs. 1,000 to your account by mistake! Please check your SMS. Send it back using this link.' What is the safest step?",
      options: [
        { text: "Check your actual bank balance page first. Do not trust SMS updates or click links.", isCorrect: true, reason: "Scammers send fake SMS alerts that look like bank deposits to trick you into sending real money.", lesson: "Verify deposits only in your actual bank app." },
        { text: "Click their link to return the money quickly.", isCorrect: false, reason: "The link will authorize a payment pulling money from your account.", lesson: "Never use stranger links to refund payments." }
      ]
    },
    // Q10 (Hard)
    { type: "UPI", title: "Failed Transaction Callback", difficulty: "Hard", icon: "💸",
      desc: "A transaction fails. Five minutes later, you receive a phone call: 'I am from your bank support team. We saw a failed payment. Tell us your PIN to retry.' How do you react?",
      options: [
        { text: "Hang up. Banks will never call you to ask for PIN codes or failed transaction passwords.", isCorrect: true, reason: "Scammers monitor failed boards or pretend to be support staff to gather secret PINs.", lesson: "Support teams never ask for secret codes." },
        { text: "Give them the PIN to complete the failed transfer.", isCorrect: false, reason: "This grants them immediate access to pull money out of your account.", lesson: "Banks do not need passwords to fix transfer failures." }
      ]
    },

    // --- SOCIAL / SOCIAL MEDIA SAFETY (Social Media Traps - 👥) ---
    // Q1 (Easy)
    { type: "SOCIAL", title: "Friend Asking for Money", difficulty: "Easy", icon: "👥",
      desc: "A message from your close relative's profile page says: 'I am in trouble and need Rs. 5,000 sent to this account immediately!' What do you do?",
      options: [
        { text: "Call your relative directly on their normal phone number to check.", isCorrect: true, reason: "Hackers take over social accounts and message friends to steal money.", lesson: "Verify money requests with a voice call." },
        { text: "Send the money immediately to help them out.", isCorrect: false, reason: "You will send money directly to a hacker who took over the profile.", lesson: "Do not send money based only on social messages." }
      ]
    },
    // Q2 (Easy)
    { type: "SOCIAL", title: "Public Giveaway Form", difficulty: "Easy", icon: "👥",
      desc: "A social media post says: 'We are giving away free tablet computers! Comment your phone number and home address below to enter.' What is the risk?",
      options: [
        { text: "Scammers will use your details to target you with phone calls and scams.", isCorrect: true, reason: "Posting contact details publicly allows scam callers to trace your identity.", lesson: "Never post personal details on public pages." },
        { text: "There is no risk. It is just a simple entry form.", isCorrect: false, reason: "Your phone number will be sold to telemarketers and scammers.", lesson: "Free giveaways often harvest personal data." }
      ]
    },
    // Q3 (Easy)
    { type: "SOCIAL", title: "Stranger Contact Request", difficulty: "Easy", icon: "👥",
      desc: "An unknown person messages you: 'Hi, you look friendly. Can I have your phone number and email to chat?' What should you do?",
      options: [
        { text: "Decline and ignore. Do not share contact info with strangers.", isCorrect: true, reason: "Strangers online can use your details to trace your family or send spam links.", lesson: "Keep your contact info private online." },
        { text: "Share your number so you can make a new friend.", isCorrect: false, reason: "This exposes your private number to unverified individuals.", lesson: "Online profiles are easily faked." }
      ]
    },
    // Q4 (Medium)
    { type: "SOCIAL", title: "Fun Profile Quizzes", difficulty: "Medium", icon: "👥",
      desc: "You see a quiz: 'See how you will look when you are old!' It asks to connect your account and access your contact list. Should you join?",
      options: [
        { text: "No. Flashy quizzes are often set up to gather your private data and contact lists.", isCorrect: true, reason: "Data collectors use fun quizzes to bypass privacy controls and read your private files.", lesson: "Do not grant account permissions to quiz apps." },
        { text: "Yes. It is just a fun cartoon picture game.", isCorrect: false, reason: "The app can copy your contact list and pictures to send spam.", lesson: "Be careful of apps asking for account link permissions." }
      ]
    },
    // Q5 (Medium)
    { type: "SOCIAL", title: "Celebrity Money Scheme", difficulty: "Medium", icon: "👥",
      desc: "A post on a famous sports player's profile page says: 'Invest Rs. 1,000 in this system today and get Rs. 10,000 back tomorrow!' What is the truth?",
      options: [
        { text: "The profile is likely hacked or fake. Real celebrities do not advertise money-doubling schemes.", isCorrect: true, reason: "Scammers take over popular profiles to advertise fake investment systems.", lesson: "Avoid high-return money links on social media." },
        { text: "Invest immediately since a famous person is sharing it.", isCorrect: false, reason: "You will lose your investment, and your payment codes will be stolen.", lesson: "Hacked pages can spread false offers easily." }
      ]
    },
    // Q6 (Medium)
    { type: "SOCIAL", title: "Government Gift Forward", difficulty: "Medium", icon: "👥",
      desc: "A WhatsApp message claims: 'The government is distributing free laptops! Forward this link to 10 friends to claim yours.' What is the right choice?",
      options: [
        { text: "Delete the message. Real government benefits are never given out for forwarding chat links.", isCorrect: true, reason: "These links lead to pages full of ads or bad files, using you to spam your friends.", lesson: "Do not forward unverified link messages." },
        { text: "Forward it to 10 friends to get your free laptop.", isCorrect: false, reason: "You will waste time and expose your friends to untrusted links.", lesson: "Always verify claims on official portals." }
      ]
    },
    // Q7 (Medium)
    { type: "SOCIAL", title: "Earning Group Invite", difficulty: "Medium", icon: "👥",
      desc: "An unknown number adds you to a chat group called 'Daily Cash Income' and sends links to download apps. How do you respond?",
      options: [
        { text: "Exit the group and block the organizer.", isCorrect: true, reason: "Strangers create groups to mass-share bad links and coordinate scams.", lesson: "Leave groups created by unknown numbers." },
        { text: "Stay in the group and check the links to see if they work.", isCorrect: false, reason: "Checking the links can trigger bad downloads on your phone.", lesson: "Scammers use groups to look legitimate." }
      ]
    },
    // Q8 (Hard)
    { type: "SOCIAL", title: "Accident Photo Link", difficulty: "Hard", icon: "👥",
      desc: "A message from a profile you know says: 'Look who died in this accident, is this you?' with a link. What should you do?",
      options: [
        { text: "Do not click. Ask them in a separate message or call if their account was hacked.", isCorrect: true, reason: "This is a common trick to get you to click a link out of shock, which steals your profile keys.", lesson: "Never click shocking or scary links." },
        { text: "Click the link immediately to see what it is.", isCorrect: false, reason: "Your account will be hacked, and you will start sending the same spam to others.", lesson: "Scammers play with your emotions to bypass caution." }
      ]
    },
    // Q9 (Hard)
    { type: "SOCIAL", title: "Advance Payment Store", difficulty: "Hard", icon: "👥",
      desc: "A social media store sells clothes at low prices but says: 'We only accept direct bank transfer payments before shipping. No cash on delivery.' Is it safe?",
      options: [
        { text: "No. Only pay on delivery or buy from verified websites with customer safety systems.", isCorrect: true, reason: "Fake shops collect direct bank payments and then delete their profiles without sending any products.", lesson: "Avoid direct bank transfers to unverified online sellers." },
        { text: "Transfer the money to secure the clothing item.", isCorrect: false, reason: "You will lose your money and receive nothing.", lesson: "Official escrow systems protect buyers." }
      ]
    },
    // Q10 (Hard)
    { type: "SOCIAL", title: "Brand Ambassador Offer", difficulty: "Hard", icon: "👥",
      desc: "An account says: 'We want you to be our brand ambassador! We will send free items, just pay a delivery fee of Rs. 300.' Should you accept?",
      options: [
        { text: "Decline. Genuine brands do not charge delivery fees to their ambassadors.", isCorrect: true, reason: "This is a trick to collect delivery charges from thousands of users.", lesson: "Verify ambassador offers with the official brand site." },
        { text: "Pay the delivery fee to get your free items.", isCorrect: false, reason: "You will pay the fee but receive no items or deals.", lesson: "Do not pay entry fees for gifts." }
      ]
    },

    // --- PRIVACY / KEEPING SECRETS SAFE (Keeping Secrets Safe - 🛡️) ---
    // Q1 (Easy)
    { type: "PRIVACY", title: "Strong Password Choice", difficulty: "Easy", icon: "🛡️",
      desc: "You are setting a password for your new email. Which of these is the safest selection?",
      options: [
        { text: "A phrase like 'Apple@2026!Simla' that is long and hard to guess.", isCorrect: true, reason: "Long phrases with symbols are extremely hard for guessing software to crack.", lesson: "Make passwords long and complex." },
        { text: "Your name and birth year like 'Rohan2005'.", isCorrect: false, reason: "This is very easy to guess from your public profile information.", lesson: "Avoid using personal details in passwords." },
        { text: "A simple pattern like '12345678' that is easy to recall.", isCorrect: false, reason: "This is the first code guess programs try when attempting to enter accounts.", lesson: "Do not use simple numeric patterns." }
      ]
    },
    // Q2 (Easy)
    { type: "PRIVACY", title: "Simple App Permissions", difficulty: "Easy", icon: "🛡️",
      desc: "A simple flashlight app requests permission to view your photos, contacts, and GPS location. What do you do?",
      options: [
        { text: "Decline and search for another app. A flashlight does not need to see your files.", isCorrect: true, reason: "Apps request extra permissions to collect and sell your private data.", lesson: "Only grant permissions that are necessary for the app to work." },
        { text: "Grant all permissions so the app works.", isCorrect: false, reason: "This gives a utility app complete access to your private phone contents.", lesson: "Flashlight apps require only the camera flash utility." }
      ]
    },
    // Q3 (Easy)
    { type: "PRIVACY", title: "Location Details Request", difficulty: "Easy", icon: "🛡️",
      desc: "A free calculator app asks you to enter your home address and phone number to start using it. What should you do?",
      options: [
        { text: "Do not type them. A calculator does not require address details.", isCorrect: true, reason: "Data collection apps gather addresses to build advertising lists.", lesson: "Do not share home details with random utility apps." },
        { text: "Enter your details to use the calculator.", isCorrect: false, reason: "You will expose your address to unknown servers.", lesson: "Verify why an app requires info." }
      ]
    },
    // Q4 (Medium)
    { type: "PRIVACY", title: "Free Book Information Form", difficulty: "Medium", icon: "🛡️",
      desc: "A website offers a free recipe book but asks for your full name, date of birth, and mother's maiden name. Is it safe to submit?",
      options: [
        { text: "No. These details are used as security questions for banks and should be kept private.", isCorrect: true, reason: "Information pages collect security questions to guess bank account recoveries.", lesson: "Keep security answers private." },
        { text: "Fill it out to download the recipe book.", isCorrect: false, reason: "You expose secret questions used to recover your secure accounts.", lesson: "Do not trade secret questions for free files." }
      ]
    },
    // Q5 (Medium)
    { type: "PRIVACY", title: "Shared Computer Password", difficulty: "Medium", icon: "🛡️",
      desc: "You log in to your account on a computer at an internet cafe. The browser asks: 'Save password for this site?' What do you choose?",
      options: [
        { text: "Choose 'Never for this site' and make sure you log out before leaving.", isCorrect: true, reason: "Saving passwords on public systems allows future users to enter your account automatically.", lesson: "Never save passwords on shared devices." },
        { text: "Click 'Yes' so you do not have to type it again next time.", isCorrect: false, reason: "Anyone using the computer after you can log in to your profile.", lesson: "Log out completely from public terminals." }
      ]
    },
    // Q6 (Medium)
    { type: "PRIVACY", title: "Selfie ID Verification", difficulty: "Medium", icon: "🛡️",
      desc: "A movie download website asks you to upload a photo of your face holding your identity card to view a video. Should you?",
      options: [
        { text: "No. Never share face photos holding identity cards with unverified websites.", isCorrect: true, reason: "Facial photos with ID cards are used by scammers to unlock bank accounts in your name.", lesson: "Keep verification photos secure." },
        { text: "Upload the picture to verify and watch the movie.", isCorrect: false, reason: "This exposes highly critical identity items to database theft.", lesson: "Only share ID cards with verified entities." }
      ]
    },
    // Q7 (Medium)
    { type: "PRIVACY", title: "Desktop Password File", difficulty: "Medium", icon: "🛡️",
      desc: "Is it safe to store all your bank and email passwords in a document named 'my-passwords.txt' on your computer desktop?",
      options: [
        { text: "No. Anyone who gains access to your device can read it instantly.", isCorrect: true, reason: "Plain text files are unencrypted and represent an easy target for anyone viewing your system.", lesson: "Avoid saving unencrypted password documents." },
        { text: "Yes, it is safe because the file is on your private device.", isCorrect: false, reason: "If your computer is connected to the internet, file reader scripts can access it.", lesson: "Use secure password vaults or write them in physical offline notebooks." }
      ]
    },
    // Q8 (Hard)
    { type: "PRIVACY", title: "OTP Verification Call", difficulty: "Hard", icon: "🛡️",
      desc: "An unknown caller claims: 'I am from your post office. I am outside your house but need the verification code sent to your phone to confirm delivery.' Should you share it?",
      options: [
        { text: "No. Never share verification codes (OTPs) with phone callers.", isCorrect: true, reason: "Verification codes are secret keys used to confirm bank transfers or account resets.", lesson: "Codes are secret keys for your accounts." },
        { text: "Give them the code to receive your delivery.", isCorrect: false, reason: "The code will authorize an account reset, locking you out.", lesson: "Confirm identity details at the door." }
      ]
    },
    // Q9 (Hard)
    { type: "PRIVACY", title: "Choosing Security Questions", difficulty: "Hard", icon: "🛡️",
      desc: "When setting up security questions for account recovery, which question choice is the safest?",
      options: [
        { text: "A question with a custom, fake answer that only you know.", isCorrect: true, reason: "Common answers like your hometown or pet name can be easily researched on social media.", lesson: "Make security answers hard to guess." },
        { text: "Choose 'My favorite food' and write 'Pizza'.", isCorrect: false, reason: "Scanners try common answers like 'Pizza' first when trying to break in.", lesson: "Avoid common or obvious answers." }
      ]
    },
    // Q10 (Hard)
    { type: "PRIVACY", title: "Sharing Email Passwords", difficulty: "Hard", icon: "🛡️",
      desc: "Your friend wants to check a single mail from your account. Should you give them your email login password?",
      options: [
        { text: "No. Log in yourself, download the document, and send it to them.", isCorrect: true, reason: "Giving away passwords compromises your safety since their device might be infected with tracking files.", lesson: "Never share account login credentials." },
        { text: "Give them the password and change it tomorrow.", isCorrect: false, reason: "Your account credentials can be copied or saved instantly.", lesson: "Keep control of your account access." }
      ]
    },

    // --- INTERN / SPOTTING FAKE JOBS (Spotting Fake Jobs - 💼) ---
    // Q1 (Easy)
    { type: "INTERN", title: "Registration Fee Job", difficulty: "Easy", icon: "💼",
      desc: "A job ad says: 'Earn Rs. 2,000 daily typing documents at home! Pay a Rs. 500 registration fee to receive your assignment.' What is the catch?",
      options: [
        { text: "Genuine jobs pay you; they never ask you to pay them to start working.", isCorrect: true, reason: "Scammers collect registration fees and then block you.", lesson: "Never pay money to get a job." },
        { text: "Pay the fee to secure your work slot.", isCorrect: false, reason: "You will lose your money and receive no assignments.", lesson: "Job fees are always scams." }
      ]
    },
    // Q2 (Easy)
    { type: "INTERN", title: "Pre-Interview ID Request", difficulty: "Easy", icon: "💼",
      desc: "An online job recruiter asks you to email a copy of your national identity card before they schedule an interview. What should you do?",
      options: [
        { text: "Refuse. Only share documents with verified companies after a formal job offer.", isCorrect: true, reason: "Scammers collect identity cards to open fake bank accounts or take loans in your name.", lesson: "Keep identity documents secure." },
        { text: "Send the card copy to secure the interview slot.", isCorrect: false, reason: "You expose your identification card details to unknown strangers.", lesson: "Verify company details before sharing identity proofs." }
      ]
    },
    // Q3 (Easy)
    { type: "INTERN", title: "Video Review Job", difficulty: "Easy", icon: "💼",
      desc: "You see an offer: 'Get paid Rs. 100 for every online video you review! No skills required.' Is it safe?",
      options: [
        { text: "Be careful. These tasks often require you to join pay channels or pay to unlock higher tasks.", isCorrect: true, reason: "Scammers offer easy video tasks to build trust, then request deposits to unlock 'VIP levels'.", lesson: "Watch out for tasks that ask for money later." },
        { text: "Join immediately to start earning easy money.", isCorrect: false, reason: "You will spend time and eventually be asked to deposit funds.", lesson: "Easy money claims are warning indicators." }
      ]
    },
    // Q4 (Medium)
    { type: "INTERN", title: "Test App Download", difficulty: "Medium", icon: "💼",
      desc: "A company recruiter tells you to download a custom test file ending in '.apk' to take a typing assessment. Should you install it?",
      options: [
        { text: "No. Assessments should be taken on official websites, not custom application files.", isCorrect: true, reason: "Custom installer files can contain tracking software that records what you type, including bank codes.", lesson: "Never install custom files for interviews." },
        { text: "Install the application to complete the test.", isCorrect: false, reason: "You will install a tracking program on your phone.", lesson: "Stick to web-based test platforms." }
      ]
    },
    // Q5 (Medium)
    { type: "INTERN", title: "Public Email Job Offer", difficulty: "Medium", icon: "💼",
      desc: "You get a job offer from a major company, but the recruiter's email ends in '@gmail.com' instead of the company's official domain name. What is the status?",
      options: [
        { text: "It is likely fake. Professional companies use their official web domains to email candidates.", isCorrect: true, reason: "Scammers use free email addresses because they cannot get access to official company domains.", lesson: "Verify emails by checking the domain suffix." },
        { text: "Accept the job since it mentions a famous company name.", isCorrect: false, reason: "You will be dealing with a scammer using a famous name to steal your documents.", lesson: "Check the email domain suffix carefully." }
      ]
    },
    // Q6 (Medium)
    { type: "INTERN", title: "No Work Job Advertisement", difficulty: "Medium", icon: "💼",
      desc: "An ad states: 'Earn Rs. 50,000 monthly! No tasks, just register and refer friends.' Should you join?",
      options: [
        { text: "No. This is likely a pyramid network where you only make money by tricking others.", isCorrect: true, reason: "Real jobs require service output; invite-only models without products are unstable and fake.", lesson: "Avoid jobs that rely only on referring friends." },
        { text: "Join and share the link with all your contacts.", isCorrect: false, reason: "You will lose your entry money and damage your relationship with friends.", lesson: "Healthy jobs trade in actual services or products." }
      ]
    },
    // Q7 (Medium)
    { type: "INTERN", title: "Premium Training Guide", difficulty: "Medium", icon: "💼",
      desc: "An agency promises: 'Guaranteed job placement! Just buy our training handbook for Rs. 800 to start.' Should you buy it?",
      options: [
        { text: "No. Placement offices cannot guarantee jobs and should not sell items to candidates.", isCorrect: true, reason: "They make money by selling useless handbooks rather than matching you with actual employers.", lesson: "Do not buy material to get employment." },
        { text: "Buy the handbook to secure your placement.", isCorrect: false, reason: "You will pay for the book and never hear from the agency again.", lesson: "Verify recruitment agencies' credibility." }
      ]
    },
    // Q8 (Hard)
    { type: "INTERN", title: "Remote Screen Sharing Interview", difficulty: "Hard", icon: "💼",
      desc: "During an online chat interview, the interviewer asks you to install a screen-sharing tool to 'configure your test dashboard'. What should you do?",
      options: [
        { text: "Refuse and exit the chat. Recruiters do not need remote control of your computer.", isCorrect: true, reason: "Scammers use remote control tools to look at your personal documents and bank logins.", lesson: "Never share control of your device screen." },
        { text: "Install the tool to show you are cooperative.", isCorrect: false, reason: "They will gain complete access to copy your private files.", lesson: "Protect your screen privacy during interviews." }
      ]
    },
    // Q9 (Hard)
    { type: "INTERN", title: "Work ID card verification", difficulty: "Hard", icon: "💼",
      desc: "A manager asks you to send a photo of your old office ID card and access token to verify your experience history. Should you?",
      options: [
        { text: "No. Share only standard experience certificates. Old tokens and ID details must remain secure.", isCorrect: true, reason: "Sharing office access card details can violate former safety rules and expose network data.", lesson: "Only share standard text reference letters." },
        { text: "Send the photo to prove your working experience.", isCorrect: false, reason: "This exposes internal codes that can be used to attack your former workplace.", lesson: "Office badges contain secure codes." }
      ]
    },
    // Q10 (Hard)
    { type: "INTERN", title: "Direct Offer Payroll Link", difficulty: "Hard", icon: "💼",
      desc: "You receive an offer letter without any interview: 'Welcome! Click here and type your bank card credentials to set up payroll.' What is the safest action?",
      options: [
        { text: "Ignore the offer. Real companies interview candidates and collect bank numbers through safe HR systems, never passwords.", isCorrect: true, reason: "Scammers send fake offers to collect bank login credentials from candidates.", lesson: "Never enter bank codes on unverified links." },
        { text: "Type your card details to set up your payroll quickly.", isCorrect: false, reason: "Your bank account will be drained by the scam team.", lesson: "Direct offers without interviews are fake." }
      ]
    },

    // --- MALWARE / BLOCKING BAD DOWNLOADS (Blocking Bad Downloads - 🦠) ---
    // Q1 (Easy)
    { type: "MALWARE", title: "Virus Warning Notification", difficulty: "Easy", icon: "🦠",
      desc: "A browser screen flashes: 'Danger! Your mobile phone has 12 viruses! Click here to download safety cleaner now!' What should you do?",
      options: [
        { text: "Close the browser tab. Websites you visit cannot scan your phone for viruses.", isCorrect: true, reason: "Fake alerts try to scare you into installing harmful files on your device.", lesson: "Ignore security alerts shown inside web pages." },
        { text: "Click the button to download and install the cleaner.", isCorrect: false, reason: "The download will install the actual virus or tracking app.", lesson: "Browser notices cannot read phone storage." }
      ]
    },
    // Q2 (Easy)
    { type: "MALWARE", title: "Free Movie App Link", difficulty: "Easy", icon: "🦠",
      desc: "A WhatsApp contact sends a link: 'Download this app to watch the latest movies for free!' It is not in the official store. Should you install it?",
      options: [
        { text: "No. Only install apps from official stores like Google Play or Apple App Store.", isCorrect: true, reason: "Apps from random links are unverified and can copy your logins and messages.", lesson: "Only download apps from official app stores." },
        { text: "Install it to watch the movies for free.", isCorrect: false, reason: "Your phone security will be compromised by hidden scripts.", lesson: "Avoid third-party application installers." }
      ]
    },
    // Q3 (Easy)
    { type: "MALWARE", title: "Unchecked Mobile Utility", difficulty: "Easy", icon: "🦠",
      desc: "You find an online tool that changes your WhatsApp background to cool 3D themes, but it is distributed as a link download. Should you install?",
      options: [
        { text: "No. Stick to standard themes inside the official app settings.", isCorrect: true, reason: "Modded utility apps often contain background monitors that capture bank passwords.", lesson: "Do not install modded apps from links." },
        { text: "Install it to get the 3D backgrounds.", isCorrect: false, reason: "Your chats and private credentials can be exported to scammers.", lesson: "Custom features are not worth safety risks." }
      ]
    },
    // Q4 (Medium)
    { type: "MALWARE", title: "Book Download Suffix Check", difficulty: "Medium", icon: "🦠",
      desc: "You download a PDF recipe book from a website, but the saved file name shows 'recipes.pdf.exe'. What is the status of this file?",
      options: [
        { text: "It is highly dangerous. A real document should end in '.pdf', not '.exe'. Delete it immediately.", isCorrect: true, reason: "Scammers disguise executable programs by double-naming them to slip past checks.", lesson: "Check the final ending code of every downloaded file." },
        { text: "Double-click it to read your recipe book.", isCorrect: false, reason: "It will run a bad program that locks your computer files.", lesson: "Files ending in .exe or .msi run code." }
      ]
    },
    // Q5 (Medium)
    { type: "MALWARE", title: "Game Cheat File", difficulty: "Medium", icon: "🦠",
      desc: "An online page says: 'Download this cheat mod to get unlimited coins in your game!' What is the risk?",
      options: [
        { text: "The mod will likely install tracking tools that monitor your banking entries.", isCorrect: true, reason: "Unlimited coin cheats are bait files used to compromise mobile systems.", lesson: "Do not download illegal game modification files." },
        { text: "Download the mod to play with unlimited coins.", isCorrect: false, reason: "Your device will slow down, and your bank passwords will be copied.", lesson: "Cheat files often act as carrier tools." }
      ]
    },
    // Q6 (Medium)
    { type: "MALWARE", title: "Desktop Charging Cable", difficulty: "Medium", icon: "🦠",
      desc: "You connect your phone to a public library computer to charge it. The phone asks: 'Allow access to files?' What do you choose?",
      options: [
        { text: "Select 'No' or 'Charge Only'. Never allow access on public terminals.", isCorrect: true, reason: "Allowing access permits computers to copy files or push bad files to your phone.", lesson: "Keep data access blocked when charging." },
        { text: "Click 'Allow' so it connects successfully.", isCorrect: false, reason: "The terminal can access your photos and download history in the background.", lesson: "Use charging ports rather than computer USB feeds." }
      ]
    },
    // Q7 (Medium)
    { type: "MALWARE", title: "Browser Outdated Notice", difficulty: "Medium", icon: "🦠",
      desc: "While reading an article, a message box says: 'Your browser is slow! Click here to speed it up.' What should you do?",
      options: [
        { text: "Ignore the alert and close the website.", isCorrect: true, reason: "Websites cannot evaluate your browser speed or optimize it with download files.", lesson: "True browser updates are handled by phone system apps." },
        { text: "Click the speed button to apply the package.", isCorrect: false, reason: "You will install a malicious script that shows pop-up ads on your screen.", lesson: "Ignore browser optimization indicators." }
      ]
    },
    // Q8 (Hard)
    { type: "MALWARE", title: "Bill Macro Document", difficulty: "Hard", icon: "🦠",
      desc: "An email contains an attached invoice. When you open it, it says: 'To view invoice details, enable document macros.' Should you allow it?",
      options: [
        { text: "No. Close the file. Macros are scripts that allow documents to download bad programs from the web.", isCorrect: true, reason: "Enabling macros permits files to launch background command tools without your permission.", lesson: "Never enable document macros on emailed attachments." },
        { text: "Click 'Enable' to read the invoice figures.", isCorrect: false, reason: "A hidden download script will run, copying your local drive keys.", lesson: "Invoice macros are signature tools for infection." }
      ]
    },
    // Q9 (Hard)
    { type: "MALWARE", title: "Unknown Source Switch", difficulty: "Hard", icon: "🦠",
      desc: "An app download page instructs you to go to phone settings and turn on 'Install from Unknown Sources'. Is this safe?",
      options: [
        { text: "No. This switch disables your phone's built-in safety checks for dangerous files.", isCorrect: true, reason: "Enabling unknown sources allows unsafe applications to modify system settings.", lesson: "Keep the unknown sources lock active on your device." },
        { text: "Enable the setting to download the app you want.", isCorrect: false, reason: "Your phone will be vulnerable to unauthorized modifications.", lesson: "Stick to certified store downloads." }
      ]
    },
    // Q10 (Hard)
    { type: "MALWARE", title: "Found Office USB", difficulty: "Hard", icon: "🦠",
      desc: "You find a USB flash drive on the floor near your office desk. The label says 'Confidential Payroll'. What do you do?",
      options: [
        { text: "Hand the drive directly to your security team or manager without plugging it in.", isCorrect: true, reason: "Attackers drop infected USB drives in public locations hoping curious staff will plug them in.", lesson: "Never plug found USB drives into any system." },
        { text: "Plug it in to find out who dropped it and return it.", isCorrect: false, reason: "It will execute automated command scripts, infecting your office network.", lesson: "USB dropping is a common target access trick." }
      ]
    },

    // --- WIFI / USING PUBLIC INTERNET SAFELY (Safe Public Internet - 🌐) ---
    // Q1 (Easy)
    { type: "WIFI", title: "Railway Balance Check", difficulty: "Easy", icon: "🌐",
      desc: "You are at a railway station and want to check your bank balance. Should you use their password-free Wi-Fi?",
      options: [
        { text: "No. Turn off Wi-Fi and use your phone's mobile data connection.", isCorrect: true, reason: "Public networks are open, meaning hackers can monitor the connection and read passwords.", lesson: "Use mobile data for personal banking tasks." },
        { text: "Yes. Public Wi-Fi is free and saves your mobile data package.", isCorrect: false, reason: "You expose your bank passwords to intercept software active on the network.", lesson: "Avoid private accounts on open networks." }
      ]
    },
    // Q2 (Easy)
    { type: "WIFI", title: "Password-Free Hotspot", difficulty: "Easy", icon: "🌐",
      desc: "You find an open hotspot named 'Free_Airport_Wi-Fi' that connects immediately without asking for a code. What is the status?",
      options: [
        { text: "It is unsecured. Your internet traffic can be captured by other devices on the same link.", isCorrect: true, reason: "Hotspots without passwords do not encrypt active data links.", lesson: "Treat password-free hotspots as public channels." },
        { text: "Connect immediately to download movie files.", isCorrect: false, reason: "Your connection data is open for viewing by other connected users.", lesson: "Avoid high-volume personal activity." }
      ]
    },
    // Q3 (Easy)
    { type: "WIFI", title: "Auto-Connect Settings", difficulty: "Easy", icon: "🌐",
      desc: "Should you keep the 'Auto-Connect to open networks' setting enabled on your mobile phone?",
      options: [
        { text: "No. Disable it. Your phone might connect to dangerous networks without you knowing.", isCorrect: true, reason: "Auto-connecting can link your device to hacker networks set up in public squares.", lesson: "Manage your Wi-Fi connections manually." },
        { text: "Yes. This ensures you always have internet connection everywhere.", isCorrect: false, reason: "Your phone will auto-link to unverified channels, exposing active apps.", lesson: "Keep automatic connections disabled." }
      ]
    },
    // Q4 (Medium)
    { type: "WIFI", title: "Public File Sharing", difficulty: "Medium", icon: "🌐",
      desc: "While using public airport Wi-Fi, is it safe to keep local file sharing (like AirDrop or network share) turned on?",
      options: [
        { text: "No. Turn off local file sharing so others on the public network cannot access your folders.", isCorrect: true, reason: "Open file sharing settings allow nearby connected users to access your storage.", lesson: "Disable file sharing utilities in public." },
        { text: "Yes. It makes sharing files with your family easier.", isCorrect: false, reason: "Any stranger on the network can copy files from your folders.", lesson: "Turn off sharing protocols when not at home." }
      ]
    },
    // Q5 (Medium)
    { type: "WIFI", title: "Unsecured Browser Warning", difficulty: "Medium", icon: "🌐",
      desc: "On a hotel network, you visit a website and your browser warns: 'Not Secure' (HTTP link instead of HTTPS). Is it safe to proceed?",
      options: [
        { text: "No. Without HTTPS, what you type is sent as plain text and can be read by others on the hotel link.", isCorrect: true, reason: "HTTP links do not encrypt data, allowing local network snoops to view entries.", lesson: "Only enter information on HTTPS websites." },
        { text: "Yes. It is a standard site, so speed is fine.", isCorrect: false, reason: "Your passwords will travel in open text format, visible to the network hub.", lesson: "Look for the padlock symbol in the address bar." }
      ]
    },
    // Q6 (Medium)
    { type: "WIFI", title: "Similar Network Names", difficulty: "Medium", icon: "🌐",
      desc: "At a coffee shop, you see two networks: 'CoffeeShop_Guest' and 'Free_Coffee_WiFi'. The cashier says the official one is the first. Which do you pick?",
      options: [
        { text: "Connect only to 'CoffeeShop_Guest' after confirming the passcode with the staff.", isCorrect: true, reason: "Scammers create hotspots with familiar names (fake twins) to catch users.", lesson: "Verify the exact network name with staff." },
        { text: "Connect to 'Free_Coffee_WiFi' since it does not require a passcode.", isCorrect: false, reason: "You will connect directly to an impostor router managed by hackers.", lesson: "Avoid connecting to unverified similar networks." }
      ]
    },
    // Q7 (Medium)
    { type: "WIFI", title: "Bus Terminal Check", difficulty: "Medium", icon: "🌐",
      desc: "You connect to a bus terminal's public Wi-Fi to check your work emails. What protection should you use?",
      options: [
        { text: "Use a secure virtual private network (VPN) to encrypt your connection traffic.", isCorrect: true, reason: "A VPN wraps your connection data in a private shell, keeping it hidden from network spies.", lesson: "Use a VPN on public links." },
        { text: "Log in quickly and do not save your passwords.", isCorrect: false, reason: "Spies can copy your email password the second you click log in.", lesson: "Quick entries are still visible to network sniffer scripts." }
      ]
    },
    // Q8 (Hard)
    { type: "WIFI", title: "Public Network Shopping", difficulty: "Hard", icon: "🌐",
      desc: "You are connected to airport Wi-Fi and want to buy a train ticket. Should you type your credit card details?",
      options: [
        { text: "No. Wait until you connect to your home Wi-Fi or use your personal mobile data.", isCorrect: true, reason: "Financial entries are highly sensitive and should not be processed on public sharing nodes.", lesson: "Avoid financial transactions on public Wi-Fi." },
        { text: "Yes, because the checkout screen uses security codes.", isCorrect: false, reason: "If the network configuration is compromised, security layers can be bypassed.", lesson: "Save shopping tasks for private networks." }
      ]
    },
    // Q9 (Hard)
    { type: "WIFI", title: "Certificate Download Request", difficulty: "Hard", icon: "🌐",
      desc: "After connecting to public Wi-Fi, a page redirects you: 'Install this internet security certificate to access our network.' What do you do?",
      options: [
        { text: "Disconnect immediately. Never install network certificates on instructions from public sites.", isCorrect: true, reason: "Installing custom certificates allows network managers to read even your encrypted bank entries.", lesson: "Reject public network certificate updates." },
        { text: "Install the certificate to gain web access.", isCorrect: false, reason: "You grant the network complete access to look at your secure passwords.", lesson: "Certificates control connection encryption levels." }
      ]
    },
    // Q10 (Hard)
    { type: "WIFI", title: "Cyber Cafe Portal", difficulty: "Hard", icon: "🌐",
      desc: "You need to access your office secure file store from a computer terminal in an internet cafe. Is this safe?",
      options: [
        { text: "No. Shared computers can contain hidden key-loggers that record every button you press.", isCorrect: true, reason: "Public terminals are unverified and can store history and session keys.", lesson: "Avoid logging into secure profiles on public computers." },
        { text: "Yes. Just use 'Incognito Mode' to stay safe.", isCorrect: false, reason: "Incognito mode does not block hardware key-loggers from capturing keystrokes.", lesson: "Incognito does not protect against installed spy tools." }
      ]
    },

    // --- IDENTITY / AVOIDING IMPOSTORS (Avoiding Impostors - 🆔) ---
    // Q1 (Easy)
    { type: "IDENTITY", title: "Power Disconnect Threat", difficulty: "Easy", icon: "🆔",
      desc: "You get a text message: 'Your electricity will be cut off in 1 hour due to unpaid bills! Call this mobile number to pay.' How do you verify?",
      options: [
        { text: "Look at your physical bill copy or log in to the official electricity board website.", isCorrect: true, reason: "Scammers use cut-off warnings to panic you into transferring funds via phone.", lesson: "Verify bill payments on official portals." },
        { text: "Call the number in the text immediately to prevent disconnection.", isCorrect: false, reason: "You will be talking to a thief who will direct you to transfer money.", lesson: "Never call support numbers sent in warning texts." }
      ]
    },
    // Q2 (Easy)
    { type: "IDENTITY", title: "Customer Care Card Check", difficulty: "Easy", icon: "🆔",
      desc: "A caller claims to be a bank agent: 'We detected duplicate transfers! Tell me your card number and the CVV code to freeze it.' Should you?",
      options: [
        { text: "No. Hang up immediately. Bank staff never ask for card numbers or CVV codes over the phone.", isCorrect: true, reason: "CVV codes authorize transactions; bank representatives never require them.", lesson: "Never tell card CVV numbers to anyone." },
        { text: "Share the card CVV code to resolve the duplicates.", isCorrect: false, reason: "The caller will use your details to make online purchases instantly.", lesson: "Keep card CVV details private." }
      ]
    },
    // Q3 (Easy)
    { type: "IDENTITY", title: "Courier Status Address Check", difficulty: "Easy", icon: "🆔",
      desc: "A text says: 'Your address is incorrect for delivery. Please update it immediately.' You are not expecting any deliveries. What is the safest action?",
      options: [
        { text: "Ignore and delete the message. It is a mass scam message.", isCorrect: true, reason: "Scammers send delivery text blocks to collect addresses and call details.", lesson: "Do not respond to unexpected package warnings." },
        { text: "Click the text link and enter your address information.", isCorrect: false, reason: "This registers your number as active, leading to target scam attempts.", lesson: "Verify order records directly inside shopping accounts." }
      ]
    },
    // Q4 (Medium)
    { type: "IDENTITY", title: "Insurance Bonus Call", difficulty: "Medium", icon: "🆔",
      desc: "A caller says: 'Your life insurance policy has matured! Get Rs. 50,000 bonus. Pay Rs. 2,000 processing fee to claim.' What should you do?",
      options: [
        { text: "Hang up. Call your official insurance company agent or branch directly.", isCorrect: true, reason: "Legitimate payouts do not require advance fees to be transferred to third-party bank accounts.", lesson: "Never pay upfront fees to claim payouts." },
        { text: "Pay the processing fee to get your bonus.", isCorrect: false, reason: "The scammer will keep your fee and disappear.", lesson: "Bonus claims requiring payments are scams." }
      ]
    },
    // Q5 (Medium)
    { type: "IDENTITY", title: "Post Office Held Package", difficulty: "Medium", icon: "🆔",
      desc: "An SMS states: 'Your package is held at the post office due to unpaid customs fee of Rs. 150. Pay via this link.' How do you verify?",
      options: [
        { text: "Go to your local post office or check the tracking ID on the official postal website.", isCorrect: true, reason: "Postal departments do not request customs payments via link SMS alerts.", lesson: "Track packages on official tracking sites." },
        { text: "Pay the small fee to release the package.", isCorrect: false, reason: "You will expose your bank card details to a fraudulent payment page.", lesson: "Small payment warnings are baits for credit card details." }
      ]
    },
    // Q6 (Medium)
    { type: "IDENTITY", title: "Father's Old Colleague", difficulty: "Medium", icon: "🆔",
      desc: "A caller claims: 'I am your father's old colleague. He asked me to send you Rs. 5,000. Scan this request to receive it.' How do you respond?",
      options: [
        { text: "Hang up and call your father directly to check.", isCorrect: true, reason: "Scammers research family names online to build trust and trick you into scanned debits.", lesson: "Confirm family reference calls with relatives directly." },
        { text: "Scan the request to receive your father's gift.", isCorrect: false, reason: "Scanning will authorize a pull transfer, losing you Rs. 5,000.", lesson: "Check with family before responding to payment calls." }
      ]
    },
    // Q7 (Medium)
    { type: "IDENTITY", title: "SIM Card Block Call", difficulty: "Medium", icon: "🆔",
      desc: "A caller warns: 'Your SIM card will be deactivated in 2 hours due to expired verification! Verify your ID details now.' What is the safest route?",
      options: [
        { text: "Hang up. Go to the official retailer store of your mobile company.", isCorrect: true, reason: "Mobile companies do not call to deactivate cards or collect ID verification over the phone.", lesson: "Resolve connection issues at official brand stores." },
        { text: "Give them your ID details to prevent deactivation.", isCorrect: false, reason: "They will use your identity documents to lock your accounts or block services.", lesson: "Do not share ID cards on call instructions." }
      ]
    },
    // Q8 (Hard)
    { type: "IDENTITY", title: "Relative Arrest Emergency", difficulty: "Hard", icon: "🆔",
      desc: "A caller claims to be a police officer: 'Your grandson has been arrested for reckless driving! Send Rs. 20,000 bail money immediately to this account.' What is your action?",
      options: [
        { text: "Hang up and call your grandson or his parents directly using your saved number.", isCorrect: true, reason: "Emergency bail calls are highly organized scams playing on your fear to steal money.", lesson: "Verify family emergencies through saved numbers." },
        { text: "Transfer the money quickly to help your grandson.", isCorrect: false, reason: "You will transfer money to a scam group, and your relative is actually safe at home.", lesson: "Verify emergency calls before making bank transfers." }
      ]
    },
    // Q9 (Hard)
    { type: "IDENTITY", title: "Remote Support Call", difficulty: "Hard", icon: "🆔",
      desc: "A caller claims to be from a technology brand support team: 'We detected security errors on your laptop! Let us connect remotely to fix it.' Should you permit?",
      options: [
        { text: "No. Hang up. Technology brands do not call users to fix unsolicited system errors.", isCorrect: true, reason: "Fake support callers use remote control tools to show fake errors and steal bank logins.", lesson: "Do not grant remote device access to callers." },
        { text: "Allow remote connection to clean up the errors.", isCorrect: false, reason: "They will lock your computer files and request payments to release them.", lesson: "Software companies do not trace system errors by voice calls." }
      ]
    },
    // Q10 (Hard)
    { type: "IDENTITY", title: "Tax Department Audit Request", difficulty: "Hard", icon: "🆔",
      desc: "You receive an email from a address ending in '@tax-audit-gov.org' asking you to email copies of your bank statement for review. Is it safe?",
      options: [
        { text: "No. Official tax departments request documentation through official portals or written letters, not random email addresses.", isCorrect: true, reason: "Scammers create domains that look like government departments to gather bank statements.", lesson: "Verify audit requests directly on the official tax portal." },
        { text: "Send the bank statements to avoid tax audits.", isCorrect: false, reason: "You expose your full transaction statements to identity theft syndicates.", lesson: "Keep statements locked away from unverified emails." }
      ]
    },

    // --- AI_SECURITY / SMART SAFETY IN AI ERA (Staying Safe with AI - 🤖) ---
    // Q1 (Easy)
    { type: "AI_SECURITY", title: "Grandson Glitchy Video Call", difficulty: "Easy", icon: "🤖",
      desc: "You get a video call from your grandson's face and voice asking for urgent cash, but the video looks slightly blurry and glitchy. What do you do?",
      options: [
        { text: "Hang up and call your grandson directly on his normal phone number first to check.", isCorrect: true, reason: "Scammers use AI tools to copy faces and voices (known as deepfakes) to trick family members.", lesson: "Always call the person back on their saved number." },
        { text: "Send the money immediately because you saw his face.", isCorrect: false, reason: "You will transfer money to a scammer using an AI-generated fake video.", lesson: "AI can mimic faces and voices easily now." },
        { text: "Ask him to show his ID card on the screen.", isCorrect: false, reason: "Scammers can make fake digital IDs or use static images to trick you.", lesson: "A direct callback is the only safe way." }
      ]
    },
    // Q2 (Easy)
    { type: "AI_SECURITY", title: "Face Cartoon App", difficulty: "Easy", icon: "🤖",
      desc: "A popular website says: 'Upload your photo, and our AI will turn you into a cartoon for free!' Is there any risk?",
      options: [
        { text: "Yes. Read their terms. Some apps keep your photo to train AI or use it without permission.", isCorrect: true, reason: "Free tools often make money by keeping, collecting, or selling your photos and personal details.", lesson: "Think before uploading your face to random AI tools." },
        { text: "No. It is just a harmless cartoon game.", isCorrect: false, reason: "You lose ownership of your facial photos once you upload them to unchecked sites.", lesson: "Your facial biometric data is valuable." },
        { text: "Upload group photos of your family to get cartoons for everyone.", isCorrect: false, reason: "This exposes your family members' faces without their consent too.", lesson: "Protect other people's privacy." }
      ]
    },
    // Q3 (Easy)
    { type: "AI_SECURITY", title: "Voice Note From Friend", difficulty: "Easy", icon: "🤖",
      desc: "You receive a voice message on WhatsApp that sounds exactly like your coworker, asking you to click a link to help verify an account. What is the safest step?",
      options: [
        { text: "Call your coworker directly or speak to them in person before opening the link.", isCorrect: true, reason: "Voice messages can be synthesized using short audio clips of your friends from public videos.", lesson: "Do not open links based only on voice messages." },
        { text: "Click the link immediately since the voice message was clear.", isCorrect: false, reason: "You will open an unsafe link that tries to capture your logins.", lesson: "AI voice cloning requires only 5 seconds of audio sample." }
      ]
    },
    // Q4 (Medium)
    { type: "AI_SECURITY", title: "Relative Account Change Voice", difficulty: "Medium", icon: "🤖",
      desc: "A voice note from your sister says: 'My banking app is locked. Please send Rs. 2,000 to this new bank account.' The voice is hers, but the language sounds unusually formal. What do you do?",
      options: [
        { text: "Call your sister using her saved number to verify the request.", isCorrect: true, reason: "Formal wording on family calls is a warning sign of AI voice generators being used by hackers.", lesson: "Watch out for strange behavior patterns in familiar voices." },
        { text: "Send the payment to the new account number immediately.", isCorrect: false, reason: "The money will go to a hacker using an AI copy of your sister's voice.", lesson: "Always verify new bank account details." }
      ]
    },
    // Q5 (Medium)
    { type: "AI_SECURITY", title: "Celebrity Investment Endorsement", difficulty: "Medium", icon: "🤖",
      desc: "You watch a video online where a famous news anchor recommends an investment app that guarantees high returns. What should you look for?",
      options: [
        { text: "Check if the lips match the audio and search official news sites to confirm.", isCorrect: true, reason: "Scammers use AI to sync celebrity lip movements with fake scripts to push scam systems.", lesson: "Famous faces in videos can be faked." },
        { text: "Download the app immediately since the anchor is trusted.", isCorrect: false, reason: "You will download a malicious app designed to capture credit cards.", lesson: "News anchors do not advertise investment apps on social feeds." }
      ]
    },
    // Q6 (Medium)
    { type: "AI_SECURITY", title: "Movie Face Swap App", difficulty: "Medium", icon: "🤖",
      desc: "An app asks for access to your camera to show your face in famous movie scenes. What is a key safety practice?",
      options: [
        { text: "Check the app permissions and select 'Don't Allow' for photos and camera if you don't trust their terms.", isCorrect: true, reason: "Face-swap apps gather facial mapping data that can be used for deepfake verification templates.", lesson: "Protect your facial data from unverified developers." },
        { text: "Allow complete camera access to make the video.", isCorrect: false, reason: "You upload biometric details to unknown databases.", lesson: "Biometric photos require high safety levels." }
      ]
    },
    // Q7 (Medium)
    { type: "AI_SECURITY", title: "Automatic Writing Helper", difficulty: "Medium", icon: "🤖",
      desc: "An AI helper app writes homework files for you but asks you to upload scanned pages of your personal files to train its system. Should you?",
      options: [
        { text: "No. Do not upload documents containing personal names or private diary details.", isCorrect: true, reason: "AI tools process uploaded files and can reveal your personal details to other users.", lesson: "Keep private document texts away from AI tools." },
        { text: "Upload the files so the tool learns your typing pattern.", isCorrect: false, reason: "You release private family documents to public data sets.", lesson: "Check app data safety terms before uploading." }
      ]
    },
    // Q8 (Hard)
    { type: "AI_SECURITY", title: "Boss Gift Card Phone Call", difficulty: "Hard", icon: "🤖",
      desc: "You receive a phone call from your manager's voice: 'I am in a meeting. Purchase 5 gift cards and text me the codes immediately.' What is the safest route?",
      options: [
        { text: "Hang up and check with your manager in person or send an official email query.", isCorrect: true, reason: "Scammers clone supervisor voice templates to panic employees into purchasing codes.", lesson: "Verify unusual payment instructions through company channels." },
        { text: "Buy the gift cards and text the codes to follow orders.", isCorrect: false, reason: "The gift card codes will be used instantly by scammers.", lesson: "Calls asking for gift cards are always scams." }
      ]
    },
    // Q9 (Hard)
    { type: "AI_SECURITY", title: "AI Resume Scanner Upload", difficulty: "Hard", icon: "🤖",
      desc: "An online job evaluation tool requests you to upload your full resume, including birth date, phone, address, and national ID code. Should you submit?",
      options: [
        { text: "No. Clean your resume of sensitive numbers like national ID codes before uploading to online tools.", isCorrect: true, reason: "Third-party scanner sites store uploads which can be hacked or sold to scammers.", lesson: "Remove sensitive details before uploading profiles." },
        { text: "Upload the full document to get a high grade.", isCorrect: false, reason: "You expose key identification codes to unverified online databases.", lesson: "Keep identity codes private on helper tools." }
      ]
    },
    // Q10 (Hard)
    { type: "AI_SECURITY", title: "Company Secrets Chat bot", difficulty: "Hard", icon: "🤖",
      desc: "You are using an AI writing bot to draft a work report. Is it safe to paste company internal customer lists or password procedures into it?",
      options: [
        { text: "No. Never input confidential office details or private customer lists into public AI platforms.", isCorrect: true, reason: "Pasted text is saved on external systems and can be exposed to others.", lesson: "Keep internal company files private." },
        { text: "Yes. It makes writing the report much faster and cleaner.", isCorrect: false, reason: "You expose company internal documents to public service logs.", lesson: "Protect company data safety policies." }
      ]
    },

    // --- ENDPOINT / SECURING DEVICES (Securing Your Devices - 💻) ---
    // Q1 (Easy)
    { type: "ENDPOINT", title: "Device Software Update", difficulty: "Easy", icon: "💻",
      desc: "Your phone screen says: 'System update available (fixes security issues)'. You are busy reading news. What is best?",
      options: [
        { text: "Save your work and update. Security updates fix safety holes that scammers use to enter your phone.", isCorrect: true, reason: "Updates keep your device safe from new viruses and hacking methods.", lesson: "Install updates as soon as possible." },
        { text: "Ignore the alert. Updates are only for new features.", isCorrect: false, reason: "Ignoring updates leaves known doors open on your phone for bad files.", lesson: "Updates protect your device's core safety." }
      ]
    },
    // Q2 (Easy)
    { type: "ENDPOINT", title: "Throwing Away an Old Phone", difficulty: "Easy", icon: "💻",
      desc: "You want to throw away or sell your old mobile phone. What is the most important step?",
      options: [
        { text: "Perform a complete factory reset to wipe all your personal photos and accounts.", isCorrect: true, reason: "Just deleting files is not enough. A factory reset ensures no one else can recover your account logins.", lesson: "Clean all data before parting with devices." },
        { text: "Just take out the SIM card and throw it away.", isCorrect: false, reason: "Your internal memory still holds photos, logged-in email accounts, and stored passwords.", lesson: "SIM removal does not clear device memory." }
      ]
    },
    // Q3 (Easy)
    { type: "ENDPOINT", title: "Lock Screen Safety", difficulty: "Easy", icon: "💻",
      desc: "You leave your phone unlocked on the restaurant table while you wash your hands. Is this safe?",
      options: [
        { text: "No. Always lock your screen before leaving your device.", isCorrect: true, reason: "Anyone can read your chats, open your bank app, or copy details in a few seconds.", lesson: "Lock your device screen whenever it is out of hand." },
        { text: "Yes, because you will be back in 30 seconds.", isCorrect: false, reason: "Thirty seconds is plenty of time for someone to download spy files.", lesson: "Do not leave devices unattended in public." }
      ]
    },
    // Q4 (Medium)
    { type: "ENDPOINT", title: "Active Bluetooth Connection", difficulty: "Medium", icon: "💻",
      desc: "You are at a crowded train station. Should you keep your Bluetooth connection turned on and set to 'Visible to All'?",
      options: [
        { text: "No. Turn off Bluetooth when not in use.", isCorrect: true, reason: "Spies use public Bluetooth connections to send bad links or access mobile files.", lesson: "Disable wireless links when in public spaces." },
        { text: "Yes. It allows quick connection to devices.", isCorrect: false, reason: "Nearby devices can targets you with transfer messages or file access probes.", lesson: "Manage device visibility settings." }
      ]
    },
    // Q5 (Medium)
    { type: "ENDPOINT", title: "Second-Hand Phone Setup", difficulty: "Medium", icon: "💻",
      desc: "You buy a cheap second-hand smartphone that already has banking and chat apps installed. How do you proceed?",
      options: [
        { text: "Perform a factory reset first. Do not use pre-installed apps.", isCorrect: true, reason: "Pre-installed apps can carry tracking programs set up by the previous owner.", lesson: "Always clear second-hand systems before use." },
        { text: "Log in to your profiles immediately since the apps are ready.", isCorrect: false, reason: "Your login passwords will be copied by invisible tracking files.", lesson: "Clear pre-installed settings." }
      ]
    },
    // Q6 (Medium)
    { type: "ENDPOINT", title: "Sharing Unlock Codes", difficulty: "Medium", icon: "💻",
      desc: "Your casual friend asks for your phone unlock PIN code so they can select a song. Should you share it?",
      options: [
        { text: "No. Type the PIN yourself to unlock the screen. Keep codes private.", isCorrect: true, reason: "Your lock code is the master key to your passwords and bank cards.", lesson: "PIN codes should not be shared with casual friends." },
        { text: "Tell them the PIN so they can select the song.", isCorrect: false, reason: "They will know the code and can unlock your phone when you are not looking.", lesson: "Type passwords privately." }
      ]
    },
    // Q7 (Medium)
    { type: "ENDPOINT", title: "Same PIN Code Setup", difficulty: "Medium", icon: "💻",
      desc: "Is it safe to use the same PIN code for your phone screen lock, bank app, and lock box?",
      options: [
        { text: "No. Use different codes for different apps.", isCorrect: true, reason: "If someone discovers your screen PIN, they will try the same code for your bank cards.", lesson: "Set unique keys for important profiles." },
        { text: "Yes. It is easier to remember one code.", isCorrect: false, reason: "One compromise unlocks all your private profiles and bank details.", lesson: "Avoid using identical password PINs." }
      ]
    },
    // Q8 (Hard)
    { type: "ENDPOINT", title: "Public Charging Stations", difficulty: "Hard", icon: "💻",
      desc: "You plug your phone directly into a public USB charger port at a bus stop. What is the safety threat?",
      options: [
        { text: "USB ports can transfer data. Scammers configure public ports to copy phone files.", isCorrect: true, reason: "A standard USB cable has data transfer lines that can be probed by modified power ports.", lesson: "Use wall outlet adaptors or data-blocking plugs." },
        { text: "There is no threat. USB ports only supply electricity.", isCorrect: false, reason: "Power ports can hide connection chips that scan device storage.", lesson: "Charge devices safely in public." }
      ]
    },
    // Q9 (Hard)
    { type: "ENDPOINT", title: "Trust this Computer Alert", difficulty: "Hard", icon: "💻",
      desc: "When charging your phone, a box appears: 'Trust this Computer?' What should you choose?",
      options: [
        { text: "Select 'Don't Trust'. This keeps your phone data locked away.", isCorrect: true, reason: "Selecting trust opens file sharing channels, allowing external drives to copy your data.", lesson: "Do not grant trust access when charging." },
        { text: "Select 'Trust' so the battery charges faster.", isCorrect: false, reason: "This opens your file system to the connected machine.", lesson: "Trust permissions control data, not battery charging speed." }
      ]
    },
    // Q10 (Hard)
    { type: "ENDPOINT", title: "Delaying System Updates", difficulty: "Hard", icon: "💻",
      desc: "A browser security update appears, but you delay it because you don't want to close your active tabs. Is this safe?",
      options: [
        { text: "No. Delaying updates leaves your browser open to attacks from bad links.", isCorrect: true, reason: "Hackers look for outdated browsers to run code when you view their websites.", lesson: "Apply security updates without delay." },
        { text: "Yes. It is safe to wait until you finish your active research.", isCorrect: false, reason: "You browse the web with known vulnerabilities open on your device.", lesson: "Prioritize security over convenient tabs." }
      ]
    },

    // --- SCADA / PROTECTING PUBLIC POWER & WATER SYSTEMS (Protecting Public Systems - 🏭) ---
    // Q1 (Easy)
    { type: "SCADA", title: "Plugging in a Personal USB at Work", difficulty: "Easy", icon: "🏭",
      desc: "You work at a city water filter plant. Can you plug in your personal USB drive to copy some festival photos?",
      options: [
        { text: "No. Never plug personal drives into control computers. It can introduce bad files that stop city services.", isCorrect: true, reason: "Critical public plants have strict rules to prevent bad files from affecting physical safety systems.", lesson: "Follow office device guidelines strictly." },
        { text: "Yes, it is only photos and cannot hurt anything.", isCorrect: false, reason: "USB drives are the most common way bad files travel into offline systems.", lesson: "Even photo folders can hide bad scripts." }
      ]
    },
    // Q2 (Easy)
    { type: "SCADA", title: "Unrecognized Visitor in Control Room", difficulty: "Easy", icon: "🏭",
      desc: "You see a person without a visitor badge looking closely at the water plant control screen. What should you do?",
      options: [
        { text: "Alert security or your manager immediately. Do not leave the visitor unattended.", isCorrect: true, reason: "Physical safety is key. Unauthorized people should not be near systems that run public services.", lesson: "Report unauthorized visitors immediately." },
        { text: "Assume they are a new employee and ignore them.", isCorrect: false, reason: "They could be an intruder attempting to change system dials.", lesson: "Never assume access permissions." }
      ]
    },
    // Q3 (Easy)
    { type: "SCADA", title: "Office Computer Mail", difficulty: "Easy", icon: "🏭",
      desc: "Is it safe to check your personal mail account on the main water pump control terminal?",
      options: [
        { text: "No. Control systems should only be used for official duties and kept separate from public networks.", isCorrect: true, reason: "Opening personal mail opens the system to bad link clicks and virus downloads.", lesson: "Keep control systems dedicated to official duties." },
        { text: "Yes, if you do it quickly during break time.", isCorrect: false, reason: "This exposes the pump controls to email link vulnerabilities.", lesson: "Separate utility links from control computers." }
      ]
    },
    // Q4 (Medium)
    { type: "SCADA", title: "Password Note Screen", difficulty: "Medium", icon: "🏭",
      desc: "A coworker writes the pump login password on a note card and sticks it to the control panel glass. What should you do?",
      options: [
        { text: "Remove the note and tell them to store passwords in a secure cabinet.", isCorrect: true, reason: "Exposed passwords allow visitors or cleaning crews to modify settings.", lesson: "Never post passwords in visible office locations." },
        { text: "Leave it since it helps the night shift log in.", isCorrect: false, reason: "Any visitor in the room can copy the codes instantly.", lesson: "Keep access codes hidden from sight." }
      ]
    },
    // Q5 (Medium)
    { type: "SCADA", title: "Social Photo Share", difficulty: "Medium", icon: "🏭",
      desc: "You take a photo of the main dashboard dials to share on your social profile with the caption 'Working Hard!'. Is this safe?",
      options: [
        { text: "No. Dial configurations and model numbers can reveal critical details to bad actors.", isCorrect: true, reason: "Background indicators in photos expose system designs to targeted attacks.", lesson: "Do not post photos of industrial control setups." },
        { text: "Yes. It shows you are proud of your public service.", isCorrect: false, reason: "You expose system labels and layouts to hackers.", lesson: "Keep plant dials private." }
      ]
    },
    // Q6 (Medium)
    { type: "SCADA", title: "Open Control Desk", difficulty: "Medium", icon: "🏭",
      desc: "You need to step away from the control console to get a coffee. Should you leave it logged in?",
      options: [
        { text: "No. Lock the console before leaving the desk.", isCorrect: true, reason: "Leaving consoles unlocked allows anyone to adjust plant controls.", lesson: "Lock consoles when leaving your desk." },
        { text: "Yes, it is only for 2 minutes and coworkers are present.", isCorrect: false, reason: "Someone can touch dials or plug in bad devices in a few seconds.", lesson: "Control safety requires constant vigilance." }
      ]
    },
    // Q7 (Medium)
    { type: "SCADA", title: "Studying System Manuals", difficulty: "Medium", icon: "🏭",
      desc: "You take an official system printout and user guide manual home to read, leaving it on your dashboard. What is the risk?",
      options: [
        { text: "The manual can be stolen or copied, exposing plant diagrams.", isCorrect: true, reason: "Official plant documents are confidential and should not be left in cars.", lesson: "Keep official manuals locked inside the plant." },
        { text: "There is no risk since the manual contains only instructions.", isCorrect: false, reason: "Intruders use manuals to identify vulnerabilities in public infrastructure.", lesson: "Treat guides as secure assets." }
      ]
    },
    // Q8 (Hard)
    { type: "SCADA", title: "Work Laptop Public Link", difficulty: "Hard", icon: "🏭",
      desc: "You carry a laptop used to adjust city grid settings. Can you connect to public hotel Wi-Fi to watch videos?",
      options: [
        { text: "No. Never connect critical system computers to public internet networks.", isCorrect: true, reason: "Public networks are open to snooping, which can allow hackers to bridge into the grid computer.", lesson: "Keep grid devices disconnected from public Wi-Fi." },
        { text: "Yes, if you use a private browser window.", isCorrect: false, reason: "Private window settings do not protect the system from connection probes.", lesson: "Critical system terminals must remain isolated." }
      ]
    },
    // Q9 (Hard)
    { type: "SCADA", title: "Alarm Bypass Callback", difficulty: "Hard", icon: "🏭",
      desc: "An alarm rings at the plant. Someone calls: 'I am the on-call engineer. Tell me the bypass password to stop the alarm.' What do you do?",
      options: [
        { text: "Refuse. Follow the plant's official emergency log guide to verify the caller's identity.", isCorrect: true, reason: "Attackers use alarms to call and trick operators into sharing password codes.", lesson: "Never share override passwords on incoming calls." },
        { text: "Give them the bypass code to silence the alarm.", isCorrect: false, reason: "You will disable safety features on instructions from a stranger.", lesson: "Verify bypass requests in person or through official directories." }
      ]
    },
    // Q10 (Hard)
    { type: "SCADA", title: "Blog Software Patch", difficulty: "Hard", icon: "🏭",
      desc: "You find a software update files on a forum blog that fixes a bugs on your pump screen. Should you install it?",
      options: [
        { text: "No. Only install official software updates provided directly by your plant's engineering team.", isCorrect: true, reason: "Forum files can contain hidden backdoors that grant remote access to public utilities.", lesson: "Only use certified software packages." },
        { text: "Install it to resolve the screen bugs quickly.", isCorrect: false, reason: "You risk installing malicious firmware on municipal infrastructure.", lesson: "Industrial systems require verified software channels." }
      ]
    },

    // --- CLOUD / STORING FILES ONLINE SAFELY (Storing Files Online Safely - ☁️) ---
    // Q1 (Easy)
    { type: "CLOUD", title: "Folder Share Choice", difficulty: "Easy", icon: "☁️",
      desc: "You want to share family photos stored online with your sister. Which sharing option is best?",
      options: [
        { text: "Share it with her email address directly. Keep the link private.", isCorrect: true, reason: "Sharing directly ensures only she can view it, preventing forwarded links from leaking.", lesson: "Restrict access to specific emails." },
        { text: "Create a public link and post it on your wall.", isCorrect: false, reason: "Anyone who clicks the link can see your family photos.", lesson: "Avoid public links for private files." }
      ]
    },
    // Q2 (Easy)
    { type: "CLOUD", title: "Single Cloud Copy", difficulty: "Easy", icon: "☁️",
      desc: "You keep all your tax documents only in a single Google Drive folder. Is this safe enough?",
      options: [
        { text: "No. Keep a second copy on a physical offline drive at home.", isCorrect: true, reason: "Cloud profiles can get locked or lose connection. Keep backups in different places.", lesson: "Store backups in at least two separate systems." },
        { text: "Yes. Cloud systems are perfect and never lock accounts.", isCorrect: false, reason: "You can lose access due to connection drops or password errors.", lesson: "No single file portal is completely safe." }
      ]
    },
    // Q3 (Easy)
    { type: "CLOUD", title: "Public Upload Site", difficulty: "Easy", icon: "☁️",
      desc: "You want to transfer a file containing your Aadhaar card copy to a printer shop and use a free public upload link. Is this safe?",
      options: [
        { text: "No. Public upload sites are open. Share it only via secure, password-protected portals.", isCorrect: true, reason: "Free upload portals store files publicly where search bots can index them.", lesson: "Never upload sensitive ID proofs to public file hosts." },
        { text: "Yes. It is temporary and will delete in 24 hours.", isCorrect: false, reason: "Your ID remains visible on open servers during that time.", lesson: "Temporary files are still readable." }
      ]
    },
    // Q4 (Medium)
    { type: "CLOUD", title: "Edit Access Link", difficulty: "Medium", icon: "☁️",
      desc: "When sharing a folder link, you set the permission level to 'Anyone with link can edit'. Is this safe for a family budget sheet?",
      options: [
        { text: "No. Set permissions to 'View Only' and limit edits to specific accounts.", isCorrect: true, reason: "Anyone with edit links can add malicious scripts or delete the sheet contents.", lesson: "Restrict write access on shared files." },
        { text: "Yes. It allows everyone to modify numbers easily.", isCorrect: false, reason: "Anyone who finds the link can delete your entire budget file.", lesson: "Use the minimum permission needed." }
      ]
    },
    // Q5 (Medium)
    { type: "CLOUD", title: "Friend's Tablet Login", difficulty: "Medium", icon: "☁️",
      desc: "You sign in to your cloud storage account on your friend's tablet to show some travel photos. What is a key step?",
      options: [
        { text: "Log out completely and verify that the browser did not save your password.", isCorrect: true, reason: "Leaving profiles active on other devices exposes your entire file list.", lesson: "Clean profiles from third-party systems." },
        { text: "Close the browser tab and hand the tablet back.", isCorrect: false, reason: "Closing tabs does not log you out, keeping your files open.", lesson: "Always click the log out button." }
      ]
    },
    // Q6 (Medium)
    { type: "CLOUD", title: "MFA Verification Lock", difficulty: "Medium", icon: "☁️",
      desc: "Should you enable two-step verification (MFA) on your online cloud storage containing tax forms?",
      options: [
        { text: "Yes. Two-step check prevents logins even if they discover your password.", isCorrect: true, reason: "MFA adds a lock code step sent to your phone, stopping unauthorized logins.", lesson: "Turn on two-step verification on all cloud accounts." },
        { text: "No. It is annoying to type codes every time.", isCorrect: false, reason: "A single leaked password gives complete access to your records.", lesson: "Security is worth the extra verify step." }
      ]
    },
    // Q7 (Medium)
    { type: "CLOUD", title: "Unprotected Backup Folder", difficulty: "Medium", icon: "☁️",
      desc: "You make a cloud backup folder for your phone contacts but leave password settings disabled. What is the risk?",
      options: [
        { text: "Anyone who scans network indexes can read and download your contact lists.", isCorrect: true, reason: "Folders without password locks are public directory channels.", lesson: "Ensure all online storage folders require login keys." },
        { text: "No risk, since contacts are just phone numbers.", isCorrect: false, reason: "Exposed numbers lead directly to target spam calls for your friends.", lesson: "Protect address listings securely." }
      ]
    },
    // Q8 (Hard)
    { type: "CLOUD", title: "Shared Family Cloud", difficulty: "Hard", icon: "☁️",
      desc: "You backup your phone files to a shared family cloud account where all members can view everything. Is it safe for work files?",
      options: [
        { text: "No. Personal family spaces should not hold office files or bank statements.", isCorrect: true, reason: "Other family members can open, delete, or leak work files by accident.", lesson: "Keep work files separate from shared family spaces." },
        { text: "Yes. It keeps everything consolidated under one bill.", isCorrect: false, reason: "You risk leaking company documents to unverified devices.", lesson: "Separate work and personal data portals." }
      ]
    },
    // Q9 (Hard)
    { type: "CLOUD", title: "Third-Party App Read Permission", difficulty: "Hard", icon: "☁️",
      desc: "A mobile photo editor app asks for permission to read and manage all your Google Drive files. Should you allow it?",
      options: [
        { text: "No. Photo apps only need local device photos, not full access to your cloud drive.", isCorrect: true, reason: "Granting full access allows apps to copy, edit, or delete all your online files.", lesson: "Keep cloud storage permissions blocked for utility apps." },
        { text: "Allow it so you can edit photos online.", isCorrect: false, reason: "The app developer can access your secure documents in the background.", lesson: "Do not grant master drive access to casual utility apps." }
      ]
    },
    // Q10 (Hard)
    { type: "CLOUD", title: "WhatsApp Chat link Share", difficulty: "Hard", icon: "☁️",
      desc: "You share a cloud document link containing your lease agreement on a WhatsApp group with 50 members. Is this safe?",
      options: [
        { text: "No. Anyone in the group can share the link with outsiders, exposing your details.", isCorrect: true, reason: "Group links are easily copied and indexed, losing you control of file access.", lesson: "Avoid sharing secure documents on large public groups." },
        { text: "Yes, since the group has only local neighbors.", isCorrect: false, reason: "You cannot control where neighbors forward the link.", lesson: "Share sensitive records in direct channels only." }
      ]
    }
];

export { allScenarios };
