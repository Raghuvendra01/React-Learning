function customRender(reactELement, container){
    // Step 1: Actual HTML element create karna
    // yahan reactElement.type iski value 'a' hn 
    // to <a></a> create hoga
    const domElement = document.createElement(reactElement.type)
    //Element ke andar text add karna
    // <a>Click me to visit google</a>
    domElement.innerHTML=reactELement.children
    // Attributes add karna
    // <a href=reactElement.props.href, target='_blank'>Click me to visit google </a>
    domElement.setAttribute('href',reactElement.props.href)
    domElement.setAttribute('target', reactElement.props.target)

    // ye humare container me pure create huye elemenet ko html me append kr dega
    // jo actual DOM element humne create kiya hai, use HTML container ke andar add kar do
    container.appendChild(domElement)



    // setAttribute hard code na krke loop se bhi kr sakte hn
}

const reactElement ={
    type: 'a',
    props: {
        href: 'https://google.com/',
        target: '_blank'
    },
    children: 'Click me to visit google'
}

const mainContainer = document.querySelector('#root')

//isme do cheeze pass krte hn ek reactObject aur iss object ko kis container me display krana h 
// ye mainContainer root element ko refer kr rha hn to root wale id element me display hoga
customRender(reactElement, mainContainer)