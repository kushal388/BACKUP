
import Learn from "./learn"

function App() {
  const username = "chai aur code"
  

  return (
    <>
    <Learn />
    <h4> learning react by {username}</h4>
    </>
  )
}

export default App


/* Note line no = 11
{username } it is called expression evaluated expression
here we cannot right full javascript like  we cannot pass if contion there

bcz when executing it will create elemet of reactelement there will be certain contion 
first line type,element,what need to show
we cannont add conditon in object like in the same manner

const reactElement = React.createElement(
  'a',
  {href :'https://google.com', target : '_blank'},
  'click me to visit'

)



*/
