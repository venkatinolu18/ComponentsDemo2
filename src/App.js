import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import Greet from './components/Greet';
import Greet2 from './components/Greet2';
import Student from './components/Student';

function App() {
  var greetmsg ="Hello, Welcome to the React component Demo - from App component";

  var name="Venkat";
  var age=25;
  var salary=35000;

  var StudentsList=[
    {id:1, name:"Venkat", age:25},
    {id:2, name:"Nageswarao", age:28},
    {id:3, name:"Jaswik", age:22}
  ];

  return (
    <div>
      <h1 className='text-center text-primary'>This is Root component</h1>
      <hr/>
      <div>
         <Greet  message={greetmsg}/>
      </div>
      <hr/>
      <div>
        <Greet2 Name={name} Age={age} Salary={salary} />
      </div>
      <hr/>
      <div>
        <Student students={StudentsList}/>
      </div>
    </div>
  );
}

export default App;
