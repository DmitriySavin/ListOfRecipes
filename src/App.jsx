import { ReceiptsList } from './components/ReceiptsList'
import { Card } from './components/Card'
import { CreateGlobalStyle } from './components/CreateGlobalStyle';
import recipes from './resipes.json';

import './App.css'

function App() {
  return (
    <ReceiptsList>
      <Card recipes={recipes}  />
       <CreateGlobalStyle />
    </ReceiptsList>
  )
}

export default App
