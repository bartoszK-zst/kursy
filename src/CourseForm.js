import { useState } from "react";

export default function CourseForm({courses =
  [
    "Programowanie w C#",
    "Angular dla początkujących",
    "Kurs Django"
  ]
}){

  const listOfCourses = courses;
  const [name, setName] = useState("");
  const [courseNumber, setCourseNumber] = useState(0);

  function HandleSubmit(e){
    e.preventDefault();
    console.log(name);
    if(courseNumber <= listOfCourses.length){
      let x = parseInt(courseNumber) - 1;
      let courseName = listOfCourses[x];
      console.log({courseName});
    }
    else{
      console.log("Nieprawidłowy numer kursu")
    }
  }

  return(
    <div className="container">
      <h2>Liczba kursów: {listOfCourses.length}</h2>
      <ol>
        {listOfCourses.map((course) => 
          <li>
            {course}
          </li>
        )}
      </ol>
      <form className="form-group container-fluid" onSubmit={HandleSubmit}>
        <label htmlFor="nameInput" className="py-2">
          Imię i nazwisko:
        </label>
        <input id="nameInput" className="form-control container-fluid" type="text"
          value={name} onChange={(e) => setName(e.target.value)}/>
        <label htmlFor="courseNumberInput" className="py-2">
          Numer kursu:
        </label>
        <input id="courseNumberInput" className="form-control container-fluid" type="number"
          onChange={(e) => setCourseNumber(e.target.value)}/>
        <p>
          <button className="btn btn-primary my-2" type="submit">Zapisz do kursu</button>
        </p>
      </form>
    </div>
  )

}