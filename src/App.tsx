import React, { useState } from 'react'
import Header from './components/Header'
import TabBar from './components/TabBar'
import FormMovel from './components/FormMovel'
import FormB2B from './components/FormB2B'
import FormColar from './components/FormColar'
import type { TipoRede } from './types'

const App: React.FC = () => {
  const [aba, setAba] = useState<TipoRede>('movel')
  const [movelDados, setMovelDados] = useState<Record<string, string>>({})
  const [b2bDados, setB2bDados] = useState<Record<string, string>>({})

  const handlePreencherMovel = (dados: Record<string, string>) => {
    setMovelDados(dados)
    setAba('movel')
  }

  const handlePreencherB2B = (dados: Record<string, string>) => {
    setB2bDados(dados)
    setAba('b2b')
  }

  return (
    <>
      <Header />
      <TabBar active={aba} onChange={setAba} />
      {aba === 'movel' && <FormMovel key={JSON.stringify(movelDados)} initialData={movelDados} />}
      {aba === 'b2b' && <FormB2B key={JSON.stringify(b2bDados)} initialData={b2bDados} />}
      {aba === 'colar' && (
        <FormColar
          onPreencherMovel={handlePreencherMovel}
          onPreencherB2B={handlePreencherB2B}
          onChangeTipo={setAba}
        />
      )}
    </>
  )
}

export default App
