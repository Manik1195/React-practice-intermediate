import { useState } from "react";
import { TabBtn } from "./TabBtn";
import { Tab } from "./Tab";

export function TabExercise(){
    const content = [
      {
        id: 0,
        summary: "React is a UI library",
        details:
          "React can be used to develop single-page, mobile, or server-rendered applications with frameworks like Next.js and React Router. Because React is only concerned with the user interface and rendering components to the DOM,",
      },
      {
        id: 1,
        summary: "Node js is a backend technology",
        details:
          "Node.js is a cross-platform, open-source JavaScript runtime environment that can run on Windows, Linux, Unix, macOS, and more. Node.js runs on the V8 JavaScript engine, and executes JavaScript code outside a web browser. According to the Stack Overflow Developer Survey, Node.js is one of the most commonly used web technologies",
      },
      {
        id:2,
        summary:'React-native is a native Mobile app',
        details:
        'In 2012 Mark Zuckerberg commented, "The biggest mistake we made as a company was betting too much on HTML5 as opposed to native". Using HTML5 for Facebook"s mobile version resulted in an unstable application that retrieved data slowly. He promised Facebook would soon deliver a better mobile experience.'

      },
      {
        id:3,
        summary:'Angualar',
        details:
        'AngularJS (also known as Angular 1) is a discontinued free and open-source JavaScript-based web framework for developing single-page applications. It was maintained mainly by Google and a community of individuals and corporations.'
      }
    ];
    return(
        <>
        <TabbedContent items={content} key={1}/>
        </>
    )

}
 export function TabbedContent({items}){
    const[activeTab,setActiveTab]=useState(0)
    return(
        <>
        <div className="tab-wrapper">
          <div className="tab-btns">
            {items.map(item=>(
                <TabBtn num={item.id} click={setActiveTab} activeTab={activeTab} key={item.id}/>
            ))}
          </div>

          <Tab item={items[activeTab]} key={activeTab}/>
          </div>
        </>
    )
}