import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";

// component adalah  potongan potongan kecil user interface buat membangun sebuah tampilan pada aplikasi //

// component itu adalah function yang mengembalikan sebuah elemen react
// component itu harus diawali dengan huruf besar
// component itu harus mengembalikan sebuah elemen react
// component itu harus dipanggil dengan tag html
// component itu harus di import jika berada di file yang berbeda

// function component
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/register" element={<Register />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
