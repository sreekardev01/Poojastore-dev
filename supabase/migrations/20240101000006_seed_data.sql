-- Migration: Seed initial data
-- Created: 2024-11-29
-- Description: Seed pooja kits, items, pincodes, slots

-- Insert pooja kits
INSERT INTO pooja_kits (slug, name_en, name_te, name_hi, description_en, description_te, description_hi, occasion_en, occasion_te, occasion_hi, price_paise) VALUES
('daily-puja', 'Daily Puja Kit', 'నిత్య పూజా కిట్', 'नित्य पूजा किट', 'Complete kit for daily worship at home with all essential items.', 'ఇంట్లో రోజూ పూజ చేసుకునేందుకు అవసరమైన అంశాలతో పూర్తి కిట్।', 'घर पर दैनिक पूजा के लिए सभी आवश्यक वस्तुओं के साथ पूर्ण किट।', 'Daily Puja', 'నిత్య పూజ', 'नित्य पूजा', 59900),
('satyanarayana-puja', 'Satyanarayana Puja Kit', 'సత్యనారాయణ పూజా కిట్', 'सत्यनारायण पूजा किट', 'Complete kit for Satyanarayana Vratam with traditional items.', 'సత్యనారాయణ వ్రతం కోసం పరంపరాగత వస్తువులతో పూర్తి కిట్।', 'सत्यनारायण व्रत के लिए पारंपरिक वस्तुओं के साथ पूर्ण किट।', 'Satyanarayana Vratam', 'సత్యనారాయణ వ్రతం', 'सत्यनारायण व्रत', 89900),
('ganesh-chaturthi', 'Ganesh Chaturthi Kit', 'వినాయక చవితి కిట్', 'गणेश चतुर्थी किट', 'Special kit for Ganesh Chaturthi celebration with eco-friendly items.', 'వినాయక చవితి ఇకో-ఫ్రెండ్లీ వస్తువులతో ప్రత్యేక కిట్।', 'गणेश चतुर्थी उत्सव के लिए पर्यावरण-अनुकूल वस्तुओं के साथ विशेष किट।', 'Ganesh Chaturthi', 'వినాయక చవితి', 'गणेश चतुर्थी', 79900),
('diwali-puja', 'Diwali Puja Kit', 'దీపావళి పూజా కిట్', 'दिवाली पूजा किट', 'Complete Diwali puja kit with Lakshmi-Ganesh items.', 'దీపావళి పూజకు లక్ష్మీ-గణేష వస్తువులతో పూర్తి కిట్।', 'दिवाली पूजा के लिए लक्ष्मी-गणेश वस्तुओं के साथ पूर्ण किट।', 'Diwali', 'దీపావళి', 'दिवाली', 99900)
ON CONFLICT (slug) DO NOTHING;

-- Insert kit items for Daily Puja Kit
WITH kit AS (SELECT id FROM pooja_kits WHERE slug = 'daily-puja')
INSERT INTO kit_items (kit_id, name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
SELECT id, item.name_en, item.name_te, item.name_hi, item.quantity, item.unit_en, item.unit_te, item.unit_hi, item.sort_order
FROM kit CROSS JOIN (VALUES
  ('Ghee', 'నెయ్యి', 'घी', 1, 'Bottle', 'బాటల్', 'बोतल', 1),
  ('Incense Sticks', 'ధూపబత్తులు', 'अगरबत्ती', 1, 'Pack', 'పాక్', 'पैक', 2),
  ('Camphor', 'కర్పూరం', 'कपूर', 1, 'Box', 'బాక్స్', 'बॉक्स', 3),
  ('Kumkum', 'కుంకుమం', 'कुमकुम', 1, 'Box', 'బాక్స్', 'बॉक्स', 4),
  ('Turmeric', 'పసుపు', 'हल्दी', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 5),
  ('Flowers', 'పువ్వులు', 'फूल', 1, 'Bunch', 'బంచ్', 'गुच्छा', 6),
  ('Fruits', 'పండ్లు', 'फल', 5, 'Pieces', 'పీసెస్', 'टुकड़े', 7),
  ('Betel Leaves', 'తామలపాకులు', 'पान के पत्ते', 5, 'Leaves', 'ఆకులు', 'पत्ते', 8),
  ('Betel Nuts', 'వాక్కలు', 'सुपारी', 5, 'Pieces', 'పీసెస్', 'टुकड़े', 9),
  ('Coconut', 'కోబ్బరి', 'नारियल', 1, 'Piece', 'పీసెస్', 'टुकड़ा', 10)
) AS item(name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
ON CONFLICT DO NOTHING;

-- Insert kit items for Satyanarayana Puja Kit
WITH kit AS (SELECT id FROM pooja_kits WHERE slug = 'satyanarayana-puja')
INSERT INTO kit_items (kit_id, name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
SELECT id, item.name_en, item.name_te, item.name_hi, item.quantity, item.unit_en, item.unit_te, item.unit_hi, item.sort_order
FROM kit CROSS JOIN (VALUES
  ('Ghee', 'నెయ్యి', 'घी', 2, 'Bottle', 'బాటల్', 'बोतल', 1),
  ('Incense Sticks', 'ధూపబత్తులు', 'अगरबत्ती', 2, 'Pack', 'పాక్', 'पैक', 2),
  ('Camphor', 'కర్పూరం', 'कपूर', 1, 'Box', 'బాక్స్', 'बॉक्स', 3),
  ('Kumkum', 'కుంకుమం', 'कुमकुम', 1, 'Box', 'బాక్స్', 'बॉक्स', 4),
  ('Turmeric', 'పసుపు', 'हल्दी', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 5),
  ('Sandalwood Paste', 'చందనం', 'चंदन', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 6),
  ('Flowers', 'పువ్వులు', 'फूल', 2, 'Bunch', 'బంచ్', 'गुच्छा', 7),
  ('Fruits', 'పండ్లు', 'फल', 10, 'Pieces', 'పీసెస్', 'टुकड़े', 8),
  ('Betel Leaves', 'తామలపాకులు', 'पान के पत्ते', 10, 'Leaves', 'ఆకులు', 'पत्ते', 9),
  ('Betel Nuts', 'వాక్కలు', 'सुपारी', 10, 'Pieces', 'పీసెస్', 'टुकड़े', 10),
  ('Coconut', 'కోబ్బరి', 'नारियल', 2, 'Pieces', 'పీసెస్', 'टुकड़े', 11),
  ('Banana Leaves', 'అరటిఅకులు', 'केले के पत्ते', 4, 'Leaves', 'ఆకులు', 'पत्ते', 12),
  ('Rice', 'అన్నం', 'चावल', 1, 'Kg', 'కజీ', 'किलो', 13),
  ('Sugar', 'పంచదారం', 'चीनी', 1, 'Kg', 'కజీ', 'किलो', 14),
  ('Panchamritam Ingredients', 'పంచామృత వస్తువులు', 'पंचामृत सामग्री', 1, 'Set', 'సెట్', 'सेट', 15)
) AS item(name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
ON CONFLICT DO NOTHING;

-- Insert kit items for Ganesh Chaturthi Kit
WITH kit AS (SELECT id FROM pooja_kits WHERE slug = 'ganesh-chaturthi')
INSERT INTO kit_items (kit_id, name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
SELECT id, item.name_en, item.name_te, item.name_hi, item.quantity, item.unit_en, item.unit_te, item.unit_hi, item.sort_order
FROM kit CROSS JOIN (VALUES
  ('Eco-friendly Ganesha Idol', 'ఇకో-ఫ్రెండ్లీ గణేశపు tượng', 'पर्यावरण-अनुकूल गणेश प्रतिमा', 1, 'Piece', 'పీసెస్', 'टुकड़ा', 1),
  ('Ghee', 'నెయ్యి', 'घी', 1, 'Bottle', 'బాటల్', 'बोतल', 2),
  ('Incense Sticks', 'ధూపబత్తులు', 'अगरबत्ती', 1, 'Pack', 'పాక్', 'पैक', 3),
  ('Camphor', 'కర్పూరం', 'कपूर', 1, 'Box', 'బాక్స్', 'बॉक्स', 4),
  ('Kumkum', 'కుంకుమం', 'कुमकुम', 1, 'Box', 'బాక్స్', 'बॉक्स', 5),
  ('Turmeric', 'పసుపు', 'हल्दी', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 6),
  ('Red Hibiscus Flowers', 'ఎర్ర మందార పువ్వులు', 'लाल गुड़हल के फूल', 1, 'Bunch', 'బంచ్', 'गुच्छा', 7),
  ('Durva Grass', 'గర్హ గ 뛰 దుర్వా', 'दूर्वा घास', 1, 'Bunch', 'బంచ్', 'गुच्छा', 8),
  ('Modak', 'మోదకాలు', 'मोदक', 21, 'Pieces', 'పీసెస్', 'टुकड़े', 9),
  ('Coconut', 'కోబ్బరి', 'नारियल', 1, 'Piece', 'పీసెస్', 'टुकड़ा', 10),
  ('Betel Leaves', 'తామలపాకులు', 'पान के पत्ते', 5, 'Leaves', 'ఆకులు', 'पत्ते', 11),
  ('Betel Nuts', 'వాక్కలు', 'सुपारी', 5, 'Pieces', 'పీసెస్', 'टुकड़े', 12),
  ('Fruits', 'పండ్లు', 'फल', 5, 'Pieces', 'పీసెస్', 'टुकड़े', 13)
) AS item(name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
ON CONFLICT DO NOTHING;

-- Insert kit items for Diwali Puja Kit
WITH kit AS (SELECT id FROM pooja_kits WHERE slug = 'diwali-puja')
INSERT INTO kit_items (kit_id, name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
SELECT id, item.name_en, item.name_te, item.name_hi, item.quantity, item.unit_en, item.unit_te, item.unit_hi, item.sort_order
FROM kit CROSS JOIN (VALUES
  ('Lakshmi-Ganesh Idol', 'లక్ష్మీ-గణేష నిర్మాణం', 'लक्ष्मी-गणेश प्रतिमा', 1, 'Set', 'సెట్', 'सेट', 1),
  ('Ghee', 'నెయ్యి', 'घी', 1, 'Bottle', 'బాటల్', 'बोतल', 2),
  ('Incense Sticks', 'ధూపబత్తులు', 'अगरबत्ती', 2, 'Pack', 'పాక్', 'पैक', 3),
  ('Camphor', 'కర్పూరం', 'कपूर', 1, 'Box', 'బాక్స్', 'बॉक्स', 4),
  ('Kumkum', 'కుంకుమం', 'कुमकुम', 1, 'Box', 'బాక్స్', 'बॉक्स', 5),
  ('Turmeric', 'పసుపు', 'हल्दी', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 6),
  ('Sandalwood Paste', 'చందనం', 'चंदन', 1, 'Packet', 'ప్యాకెట్', 'पैकेट', 7),
  ('Flowers', 'పువ్వులు', 'फूल', 2, 'Bunch', 'బంచ్', 'गुच्छा', 8),
  ('Marigold Flowers', 'బంతి పువ్వులు', 'गेंदे के फूल', 1, 'Bunch', 'బంచ్', 'गुच्छा', 9),
  ('Fruits', 'పండ్లు', 'फल', 10, 'Pieces', 'పీసెస్', 'टुकड़े', 10),
  ('Betel Leaves', 'తామలపాకులు', 'पान के पत्ते', 10, 'Leaves', 'ఆకులు', 'पत्ते', 11),
  ('Betel Nuts', 'వాక్కలు', 'सुपारी', 10, 'Pieces', 'పీసెస్', 'टुकड़े', 12),
  ('Coconut', 'కోబ్బరి', 'नारियल', 1, 'Piece', 'పీసెస్', 'टुकड़ा', 13),
  ('Sweets', 'మిఠాయి', 'मिठाई', 1, 'Box', 'బాక్స్', 'बॉक्स', 14),
  ('Diyas', 'దీపాలు', 'दिये', 11, 'Pieces', 'పీసెస్', 'टुकड़े', 15),
  ('Rangoli Colors', 'రంగోలి రంగులు', 'रंगोली रंग', 1, 'Set', 'సెట్', 'सेट', 16)
) AS item(name_en, name_te, name_hi, quantity, unit_en, unit_te, unit_hi, sort_order)
ON CONFLICT DO NOTHING;

-- Insert delivery slots
INSERT INTO delivery_slots (slot_name_en, slot_name_te, slot_name_hi, start_time, end_time, cutoff_time, sort_order) VALUES
('Morning', 'ఉదయం', 'सुबह', '09:00:00', '12:00:00', '14:00:00', 1),
('Afternoon', 'మధ్యాహ్నం', 'दोपहर', '12:00:00', '15:00:00', '14:00:00', 2),
('Evening', 'సాయంత్రం', 'शाम', '15:00:00', '18:00:00', '14:00:00', 3)
ON CONFLICT (slot_name_en) DO NOTHING;

-- Insert 100 Hyderabad pincodes (key areas)
INSERT INTO delivery_pincodes (pincode, area_name_en, area_name_te, area_name_hi) VALUES
('500001', 'Secunderabad', 'సికింద్రాబాద్', 'सिकंदराबाद'),
('500002', 'Hyderabad GPO', 'హైదరాబాద్ జీపిఓ', 'हैदराबाद GPO'),
('500003', 'Khairatabad', 'ఖైరతాబాద్', 'खैरताबाद'),
('500004', 'Nampally', 'నంపల్లి', 'नमपल्ली'),
('500005', 'Saifabad', 'సైఫాబాద్', 'सैफाबाद'),
('500006', 'Abids', 'అబిడ్స్', 'अबिद्स'),
('500007', 'Barkatpura', 'బర్కత్‌పూరా', 'बरकतपुरा'),
('500008', 'Kachiguda', 'కాచిగూడా', 'काचिगुड़ा'),
('500009', 'Tilaknagar', 'తిలక్‌నగర్', 'तिलकनगर'),
('500010', 'Musheerabad', 'ముశీరాబాద్', 'मुशीराबाद'),
('500011', 'Gandhinagar', 'గాంధీనగర్', 'गांधीनगर'),
('500012', 'Vidyanagar', 'విద్యానగర్', 'विद्यानगर'),
('500013', 'Ramanthapur', 'రామంటాపూర్', 'रामंतापुर'),
('500014', 'Amberpet', 'అంబర్‌పేట్', 'अंबरपेट'),
('500015', 'Gaddiannaram', 'గడిఅన్నారం', 'गडिअन्नाराम'),
('500016', 'Saidabad', 'సైదాబాద్', 'सैदाबाद'),
('500017', 'Santosh Nagar', 'సంతోష్ నగర్', 'संतोष नगर'),
('500018', 'Barkas', 'బార్కాస్', 'बरकस'),
('500019', 'Bandlaguda', 'బండ్లగూడా', 'बंडलगुड़ा'),
('500020', 'Chandrayangutta', 'చంద్రాయణ్‌గుట్ట', 'चंद्रयणगुट्टा'),
('500021', 'Falaknuma', 'ఫలక్‌నుమా', 'फालकनुमा'),
('500022', 'Baharampura', 'బహారంపూర', 'बहरामपुरा'),
('500023', 'Dabirpura', 'దాబీర్‌పూరా', 'दबीरपुरा'),
('500024', 'Rein Bazar', 'రెయిన్‌ బజార్', 'रेन बाजार'),
('500025', 'Yakutpura', 'యాకూత్‌పూరా', 'याकूतपुरा'),
('500026', 'Kishan Bagh', 'కిషాన్‌ బాగ్', 'किशन बाग'),
('500027', 'Chanikyapuri', 'చాణక్యాపూరి', 'चाणक्यपुरी'),
('500028', 'Mallepally', 'మల్లెపల్లి', 'मल्लेपल्ली'),
('500029', 'Bahadurpura', 'బహదూర్‌పూరా', 'बहादुरपुरा'),
('500030', 'Shamsheerganj', 'షంషీర్‌గంజ్', 'शमशीरगंज'),
('500031', 'Talabkatta', 'తలాబ్కట్ట', 'तालाबकट्टा'),
('500032', 'Moghalpura', 'మోగల్పూరా', 'मोगलपुरा'),
('500033', 'Noor Khan Bazar', 'నూర్‌ ఖాన్‌ బజార్', 'नूर खान बाजार'),
('500034', 'Chowk', 'చౌక్', 'चौक'),
('500035', 'Pathergatti', 'పాతర్‌గట్టి', 'पथेरगट्टी'),
('500036', 'Madannapet', 'మదన్నాపేట్', 'मदन्नापेट'),
('500037', 'Moghalpura', 'మోగల్పూరా', 'मोगलपुरा'),
('500038', 'Mehdipatnam', 'మెహ్దీపట్నం', 'मेहदीपट्नम'),
('500039', 'Gudimalkapur', 'గుడిమల్కాపూర్', 'गुडिमल्कापुर'),
('500040', 'Asif Nagar', 'అసీఫ్‌ నగర్', 'आसिफ नगर'),
('500041', 'Vijayanagar Colony', 'విజయనగర్ కొలోని', 'विजयनगर कॉलोनी'),
('500042', 'Ahmed Nagar', 'అహ్మద్ నగర్', 'अहमद नगर'),
('500043', 'Tadbund', 'తడ్బुంద్', 'ताडबुंद'),
('500044', 'Bolarum', 'బోలారం', 'बोलारम'),
('500045', 'Alwal', 'ఆల్వాల్', 'अलवल'),
('500046', 'Machabollaram', 'మచ్చబోలారం', 'मचबोलारम'),
('500047', 'Trimulgherry', 'త్రిముల్‌గెర్రి', 'त्रिमुलघेरी'),
('500048', 'Begumpet', 'బేగంపేట్', 'बेगमपेट'),
('500049', 'Sanjeevaiah Park', 'సంజీవయ్య పార్క్', 'संजीवैया पार्क'),
('500050', 'Khairatabad', 'ఖైరతాబాద్', 'खैरताबाद'),
('500051', 'Somajiguda', 'సోమజిగూడా', 'सोमाजिगुड़ा'),
('500052', 'Punjagutta', 'పంజగుట్ట', 'पंजगुट्टा'),
('500053', 'Banjara Hills', 'బంజారా హిల్ల్స్', 'बंजारा हिल्स'),
('500054', 'Jubilee Hills', 'జూబ్లీ హిల్ల్స్', 'जुबली हिल्स'),
('500055', 'Kavuri Hills', 'కవూరి హిల్ల్స్', 'कवूरी हिल्स'),
('500056', 'Madhapur', 'మాధాపూర్', 'माधापुर'),
('500057', 'Hitech City', 'హైటెక్ సిటీ', 'हाईटेक सिटी'),
('500058', 'Gachibowli', 'గాచిబౌలి', 'गाचीबौली'),
('500059', 'Kondapur', 'కొండాపూర్', 'कोंडापुर'),
('500060', 'Miyapur', 'మియాపూర్', 'मियापुर'),
('500061', 'Kukatpally', 'కూకట్‌పల్లి', 'कुकटपल्ली'),
('500062', 'Bachupally', 'బచుపల్లి', 'बचुपल्ली'),
('500063', 'Nizampet', 'నిజాంపేట్', 'निजामपेट'),
('500064', 'KPHB Colony', 'కెపిహ‌بی колоనీ', 'केपीएचबी कॉलोनी'),
('500065', 'JNTU', 'జేఎన్‌టీయు', 'जेएनटीयू'),
('500066', 'Hydernagar', 'హైదర్‌నగర్', 'हैदरनगर'),
('500067', 'Allwyn Colony', 'ఆల్విన్ కొలోని', 'ऑल्विन कॉलोनी'),
('500068', 'Moosapet', 'మూసాపేట్', 'मूसापेट'),
('500069', 'Balangar', 'బలாநగర్', 'बालानगर'),
('500070', 'Fathenagar', 'ఫతేనగర్', 'फतेहनगर'),
('500071', 'Sanathnagar', 'సనత్‌నగర్', 'सनतनगर'),
('500072', 'Erragadda', 'ఎర్రగడ్డ', 'एर्रगड्डा'),
('500073', 'Ameerpet', 'అమీర్‌పేట్', 'अमीरपेट'),
('500074', 'Srinagar Colony', 'శ్రీనగర్ колоని', 'श्रीनगर कॉलोनी'),
('500075', 'Yousufguda', 'యోసూఫ్‌గూడా', 'यूसुफगुड़ा'),
('500076', 'Jubilee Hills Check Post', 'జూబ్లీ హిల్స్ చెక్ పోస్ట్', 'जुबली हिल्स चेक पोस्ट'),
('500077', 'Shaikpet', 'షైక్‌పేట్', 'शैकपेट'),
('500078', 'Golconda', 'గోల్కొండ', 'गोलकुंडा'),
('500079', 'Tolichowki', 'తోలిచౌకి', 'तोलिचौकी'),
('500080', 'Mehdipatnam', 'మెహ్దీపట్నం', 'मेहदीपट्नम'),
('500081', 'Vengal', 'వెంగల్', 'वेंगल'),
('500082', 'Attapur', 'అత్తాపూర్', 'अत्तापुर'),
('500083', 'Rajendra Nagar', 'రాజేంద్ర నగర్', 'राजेंद्र नगर'),
('500084', 'Shamshabad', 'షంషాబాద్', 'शमशाबाद'),
('500085', 'Maheshwaram', 'మహేశ్వరం', 'महेश्वरम'),
('500086', 'Kothur', 'కోతూర్', 'कोथुर'),
('500087', 'Shadnagar', 'షాద్‌నగర్', 'शादनगर'),
('500088', 'Farooqnagar', 'ఫారూక్‌నగర్', 'फारूकनगर'),
('500089', 'Kowdipally', 'కౌడిపల్లి', 'कौडिपल्ली'),
('500090', 'Medchal', 'మేడ్సల్', 'मेदचल'),
('500091', 'Dundigal', 'డుండిగల్', 'डुंडीगल'),
('500092', 'Ghatkesar', 'ఘట్కేసర్', 'घटकेसर'),
('500093', 'Keesara', 'కీసారా', 'कीसारा'),
('500094', 'Singapoor', 'సింగపూర్', 'सिंगापुर'),
('500095', 'Uppal', 'ఉప్పల్', 'उप्पल'),
('500096', 'Peerzadiguda', 'పీర్జాదిగూడా', 'पीरजादिगुड़ा'),
('500097', 'Boduppal', 'బోడుప్పల్', 'बोडुप्पल'),
('500098', 'Nagaram', 'నాగరం', 'नागाराम'),
('500099', 'Cherlapally', 'చర్లాపల్లి', 'चर्लापल्ली'),
('500100', 'Malkajgiri', 'మల్కాజ్గిరి', 'मल्काजगिरी')
ON CONFLICT (pincode) DO NOTHING;