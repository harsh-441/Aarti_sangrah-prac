import React, { useState } from 'react'
import Aarti_card from './components/aarti_card'
import Aarti_view from './components/Aarti_view'

const Cards = [
  {
    godImage: "https://i.pinimg.com/736x/85/36/cb/8536cb9952b85b792aa2ff180cdd07c9.jpg",
    godName: "Lord Ganesha",
    aartiText: `Jai Ganesh, Jai Ganesh, Jai Ganesh Deva.
Mata Jaki Parvati, Pita Mahadeva.
Ek Dant Dayavant, Char Bhuja Dhari.
Mathe Pe Sindoor Sohe, Muse Ki Savari.
Jai Ganesh, Jai Ganesh, Jai Ganesh Deva.

Pan Chadhe, Phul Chadhe, Aur Chadhe Meva.
Ladduan Ka Bhog Lage, Sant Kare Seva.
Jai Ganesh, Jai Ganesh, Jai Ganesh Deva.

Andhan Ko Aankh Det, Kodhin Ko Kaya.
Banjhan Ko Putra Det, Nirdhan Ko Maya.
Jai Ganesh, Jai Ganesh, Jai Ganesh Deva.

Sura Shyam Sharan Aaye, Safal Kije Seva.
Mata Jaki Parvati, Pita Mahadeva.
Jai Ganesh, Jai Ganesh, Jai Ganesh Deva.`
  },
  {
    godImage: "https://i.pinimg.com/736x/38/7d/76/387d769991cfb07971808945d8d5fba7.jpg",
    godName: "Lord Shiva",
    aartiText: `Om Jai Shiv Omkara, Swami Jai Shiv Omkara.
Brahma, Vishnu, Sadashiv, Ardhangi Dhara.
Om Jai Shiv Omkara.

Ekanan Chaturanan Panchanan Raje.
Hansanan Garudasan Vrishvahan Saje.
Om Jai Shiv Omkara.

Do Bhuj Char Chaturbhuj Dasbhuj Ati Sohe.
Trigun Roop Nirakhate Tribhuvan Jan Mohe.
Om Jai Shiv Omkara.

Akshamala Vanamala Mundamala Dhari.
Chandan Mrigamad Sohai Bhale Shashi Dhari.
Om Jai Shiv Omkara.

Shvetambar Pitambar Baghambar Ange.
Sanakadik Garudadik Bhootadik Sange.
Om Jai Shiv Omkara.`
  },
  {
    godImage: "https://i.pinimg.com/736x/d7/44/aa/d744aaf860bb6a37ad6fbf371546db74.jpg",
    godName: "Lord Hanuman",
    aartiText: `Aarti Kije Hanuman Lala Ki.
Dusht Dalan Raghunath Kala Ki.

Jake Bal Se Girivar Kanpe.
Rog Dosh Ja Ke Nikat Na Jhanpe.
Anjani Putra Maha Baldayee.
Santan Ke Prabhu Sada Sahayee.
Aarti Kije Hanuman Lala Ki.

De Bira Raghunath Pathaye.
Lanka Jari Siya Sudi Laye.
Lanka So Kot Samudra Si Khai.
Jat Pavan Sut Bar Na Lai.
Aarti Kije Hanuman Lala Ki.

Lanka Jari Asur Sanhare.
Siyaramji Ke Kaj Sanvare.
Lakshman Murchhit Pade Sakare.
Aani Sajivan Pran Ubare.
Aarti Kije Hanuman Lala Ki.`
  },
  {
    godImage: "https://i.pinimg.com/736x/a4/7a/a2/a47aa2c89eef655d5583fc3a72963ca1.jpg",
    godName: "Lord Krishna",
    aartiText: `Aarti Kunj Bihari Ki,
Shri Girdhar Krishna Murari Ki.

Gale Mein Baijanti Mala,
Bajave Murali Madhur Bala.
Shravan Mein Kundal Jhalakala,
Nand Ke Anand Nandlala.
Gagan Sam Ang Kanti Kali,
Radhika Chamak Rahi Aali.
Latan Mein Thadhe Banamali;
Bhramar Si Alak, Kasturi Tilak,
Chandra Si Jhalak;
Lalit Chavi Shyama Pyari Ki.
Aarti Kunj Bihari Ki.

Kanakmay Mor Mukut Bilse,
Devata Darsan Ko Tarse.
Gagan So Suman Raasi Barse;
Baje Murchang, Madhur Mridang,
Gwaalin Sang;
Atul Rati Gop Kumaari Ki.
Aarti Kunj Bihari Ki.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/a8/65/4b/a8654b479f69b78dd3427727d2fbc184.jpg",
    godName: "Lord Rama",
    aartiText: `Shri Ram Chandra Kripalu Bhajman
Haran Bhavbhay Darunam.
Navkanj Lochan Kanjmukh
Karpad Kanjam Dharunam.

Kandarp Aganit Amit Chhavi
Navneel Neeraj Sundaram.
Pat Peet Manahu Tadit Ruchi Shuchi
Noumi Janak Sutavaram.

Bhaju Deenbandhu Dinesh Danav
Daitya Vansh Nikandanam.
Raghunand Anandkand Koshal
Chand Dasharath Nandanam.

Sira Mukut Kundal Tilak Charu
Udaru Anga Vibhushanam.
Aajaanu Bhuja Shar Chaap Dhar
Sangram Jit Khar Dushanam.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/21/77/8d/21778d3e1d760a3143e695d8d48c19f3.jpg",
    godName: "Goddess Durga",
    aartiText: `Jai Ambe Gauri, Maiya Jai Shyama Gauri.
Tumko Nishdin Dhyavat, Hari Brahma Shivari.
Om Jai Ambe Gauri.

Mang Sindur Virajat, Tiko Mrigamad Ko.
Ujjval Se Dou Naina, Chandravadan Niko.
Om Jai Ambe Gauri.

Kanak Saman Kalevar, Raktambar Rajai.
Raktpushp Gal Mala, Kanthan Par Sajai.
Om Jai Ambe Gauri.

Kehari Vahan Rajat, Khadg Khappar Dhari.
Sur Nar Munijan Sevat, Tinake Dukhahari.
Om Jai Ambe Gauri.`
  },
  {
    godImage: "https://i.pinimg.com/736x/d0/7b/f5/d07bf5ca9083eb4f6d30bae1b75803e7.jpg",
    godName: "Goddess Lakshmi",
    aartiText: `Om Jai Lakshmi Mata, Maiya Jai Lakshmi Mata.
Tumko Nishdin Dhyavat, Hari Vishnu Vidhata.
Om Jai Lakshmi Mata.

Uma Rama Brahmani, Tum Hi Jag Mata.
Surya Chandrama Dhyavat, Narad Rishi Gata.
Om Jai Lakshmi Mata.

Durga Roop Niranjani, Sukh Sampatti Data.
Jo Koi Tumko Dhyavat, Riddhi Siddhi Dhan Pata.
Om Jai Lakshmi Mata.

Tum Patal Nivasini, Tum Hi Shubh Data.
Karm Prabhav Prakashini, Bhavanidhi Ki Trata.
Om Jai Lakshmi Mata.`
  },
  {
    godImage: "https://i.pinimg.com/736x/f9/a7/48/f9a748456d6952f8219fdbdc44b56ead.jpg",
    godName: "Goddess Saraswati",
    aartiText: `Jai Saraswati Mata, Maiya Jai Saraswati Mata.
Sadgun Vaibhav Shalini, Tribhuvan Vikhyata.
Jai Saraswati Mata.

Chandravadani Padmasini, Dyuti Mangalkare.
Sohe Shubh Hansa Savari, Atul Tejdhari.
Jai Saraswati Mata.

Baen Kar Mein Veena, Daen Kar Mala.
Shish Mukut Mani Sohe, Gal Motiyan Mala.
Jai Saraswati Mata.

Devi Sharan Jo Aaye, Unaka Uddhar Kiya.
Paithi Manthi Bharat Mata, Jagat Uddhar Kiya.
Jai Saraswati Mata.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/c5/dd/16/c5dd16e2941853db889edcab684369a6.jpg",
    godName: "Goddess Kali",
    aartiText: `Mangal Ki Seva Sun Meri Deva,
Hath Jod Tere Dwar Khade.
Pan Supari Dhvaja Nariyal,
Le Jwala Teri Bhent Dhare.

Sun Jagdambe Kar Na Vilambe,
Santan Ke Bhandar Bhare.
Santan Pratipalai Sada Khushalai,
Jai Kali Kalyan Kare.

Maha Kali Nam Tiharo,
Puje Tumhe Bhavani.
Santan Ki Raksha Karati,
Daridra Duhkhaharini.

Mangal Ki Seva Sun Meri Deva,
Hath Jod Tere Dwar Khade.
Jai Kali Kalyan Kare.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/cc/7e/4f/cc7e4f2525ddcd01a16cfa52b25dcb7e.jpg",
    godName: "Lord Vishnu",
    aartiText: `Om Jai Jagdish Hare, Swami Jai Jagdish Hare.
Bhakt Jano Ke Sankat, Das Jano Ke Sankat,
Kshan Mein Door Kare.
Om Jai Jagdish Hare.

Jo Dhyave Phal Pave, Dukh Binase Man Ka.
Swami Dukh Binase Man Ka.
Sukh Sampatti Ghar Aave, Sukh Sampatti Ghar Aave,
Kasht Mite Tan Ka.
Om Jai Jagdish Hare.

Mata Pita Tum Mere, Sharan Gahu Mein Kiski.
Swami Sharan Gahu Mein Kiski.
Tum Bin Aur Na Duja, Tum Bin Aur Na Duja,
Aas Karu Mein Jiski.
Om Jai Jagdish Hare.

Tum Puran Paramatma, Tum Antaryami.
Swami Tum Antaryami.
Parbrahma Parmeshwar, Parbrahma Parmeshwar,
Tum Sabke Swami.
Om Jai Jagdish Hare.`
  },
  {
    godImage: "https://i.pinimg.com/736x/f9/16/55/f91655ef3f798f80f15d1760eee6f6f9.jpg",
    godName: "Lord Surya",
    aartiText: `Jai Kashyap Nandan, Om Jai Aditi Nandan.
Tribhuvan Timir Nikandan, Bhakt Hriday Chandan.
Jai Kashyap Nandan.

Sapt Ashva Rath Rajat, Ek Chakra Dhari.
Duhkhahaari, Sukhkaari, Sharanagat Pratipaari.
Jai Kashyap Nandan.

Sur Muni Bhusur Vandit, Vimal Vimal Mahima.
Diwakar Divya Murti, Aparampaar Garima.
Jai Kashyap Nandan.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/2a/f7/f6/2af7f633469a4cfdeb93f97489a3bd0f.jpg",
    godName: "Lord Shani Dev",
    aartiText: `Jai Jai Shri Shani Dev Bhaktan Hitkari.
Suraj Ke Putra Prabhu Chhaya Mahatari.
Jai Jai Shri Shani Dev.

Shyam Ang Vakra Drishti Chaturbhuj Dhari.
Nilambar Dhar Nath Gaj Ki Asavari.
Jai Jai Shri Shani Dev.

Kirit Mukut Shish Rajit Dipat Hai Lilar.
Muktan Ki Mala Gale Shobhit Balihar.
Jai Jai Shri Shani Dev.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/67/cd/9e/67cd9e3e9715cd39a439072af794340a.jpg",
    godName: "Santoshi Mata",
    aartiText: `Jai Santoshi Mata, Maiya Jai Santoshi Mata.
Apne Sevak Jan Ko, Sukh Sampatti Data.
Jai Santoshi Mata.

Sundar Chir Sunahari, Ma Dharan Kinho.
Hira Panna Damake, Shringar Ma Kinho.
Jai Santoshi Mata.

Gud Chana Ka Bhog Lage, Dudh Peda Kesar.
Jo Koyi Chhadhve Tumko, Purve Man Ki Aasa.
Jai Santoshi Mata.`
  },
  {
    godImage: "https://i.pinimg.com/1200x/fa/03/ca/fa03ca64efacb62bbe85869fa371411f.jpg",
    godName: "Sai Baba",
    aartiText: `Aarti Sai Baba, Saukhyadatara Jiva.
Charanarajatali Dyava Dasa Visava, Bhakta Visava.
Aarti Sai Baba.

Jaluniya Ananga, Sasvarupi Rahe Danga.
Mumukshu Janan Davi, Nija Dola Shriranga, Dola Shriranga.
Aarti Sai Baba.

Jaya Mani Jaisa Bhava, Taya Taisa Anubhava.
Davisi Dayaghana, Aisi Tuzi Hi Mava, Tuzi Hi Mava.
Aarti Sai Baba.`
  },
  {
    godImage: "https://i.pinimg.com/736x/7d/8a/3a/7d8a3abac05137784a6605ce91feed65.jpg",
    godName: "Lord Brahma",
    aartiText: `Jai Brahma Deva, Om Jai Brahma Deva.
Tumhare Darshan Ko, Sura Muni Sab Sev.
Jai Brahma Deva.

Chatur Anan Param Purush, Shvetambar Dhari.
Hans Vahan Rajat, Hansa Vahan Rajat,
Sabake Hitkari.
Jai Brahma Deva.

Vidhi Utpatti Karata, Palan Karta Tumhi.
Tumhi Laya Karta, Prabhu Tumhi Laya Karta,
Pujat Hai Jan Sabhi.
Jai Brahma Deva.`
  }
];

const App = () => {
  const [selectedGod, setSelectedGod] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCards = Cards.filter(god =>
    god.godName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {selectedGod ? (
        <Aarti_view
          god={selectedGod}
          onBackClick={() => setSelectedGod(null)}
        />
      ) : (
        <>
          <div className="logo-container">
            <h1 className="logo">Aarti Sangrah</h1>
          </div>
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search God Name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className='parent'>
            {filteredCards.length > 0 ? (
              filteredCards.map(function (elem, index) {
                return (
                  <Aarti_card
                    key={index}
                    godName={elem.godName}
                    godImage={elem.godImage}
                    onViewClick={() => setSelectedGod(elem)}
                  />
                )
              })
            ) : (
              <h2 style={{ textAlign: 'center', width: '100%', color: '#888' }}>No results found.</h2>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default App
