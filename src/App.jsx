import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Header from './components/Header';
import Container from './components/Container';
import DetailComponent from './components/DetailComponent';
import ListComponent from './components/ListComponent';

function App() {
  
  return (
    <>
      <Header/>
      <Container listComponent={<ListComponent/>} detailComponent={<DetailComponent/>}/>
    </>
  )
}

export default App
