// function Greet2({Name, Age, Salary}) - Destructuring props for cleaner code
function Greet2(props){
  return(
    <div>
      <h1 className="text-center text-danger"> This is Greet 2</h1>
      <h2 className="text-center">Name:{props.Name}, Age:{props.Age} Salary:{props.Salary} </h2>
    </div>
  )
}
export default Greet2;