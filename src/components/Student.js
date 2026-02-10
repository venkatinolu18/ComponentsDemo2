function Student(props) {
    return (
        <div>
            <h1 className="text-danger">Students Details : </h1>
            {props.students.map(student => (
                <div key={student.id}>
                    <h5>{student.name}</h5>
                    <p>Age: {student.age}</p>
                </div>
            ))}
            <hr/>
            
            <table className="table table-bordered">
                <thead>
                    <tr>    
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                {props.students.map(student => (
                    <tr key={student.id}>
                        <td>{student.id}</td>
                        <td>{student.name}</td>
                        <td>{student.age}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            

        </div>
    );
}

export default Student;