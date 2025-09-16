import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


// component adalah  potongan potongan kecil user interface buat membangun sebuah tampilan pada aplikasi //

// component itu adalah function yang mengembalikan sebuah elemen react
// component itu harus diawali dengan huruf besar
// component itu harus mengembalikan sebuah elemen react
// component itu harus dipanggil dengan tag html
// component itu harus di import jika berada di file yang berbeda

// function component 
function App() {
  const [count, setCount] = useState(0)


  function Heading({isi, subtitle}) {
    return (
      <div style={{ textAlign: "left" }}>
        <h1>{isi}</h1>
        <h1>{subtitle}</h1>
      </div>
    );
  }

  return (
    <>
      <h1>Tes</h1>
      <h1>Tes</h1>
      <Heading  isi = "ini heading di react" subtitle = "React dengan vite"/>
      <Heading  isi = "react enak" subtitle = "React idolaku"/>
      <Heading  isi = "Javascript tidak bisa memmbeli lambo" subtitle = "chum is fun"/>

    </>
    // <>
    //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p>
    // </>
  )
}

export default App
