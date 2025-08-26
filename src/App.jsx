function EmployeeAward({ name, years }) {
  return (
    <>
      <h2>{name}</h2>
      <p>Years at Company: {years}</p>
      <p>{years >= 5 ? "Eligible for Long Service Award 🎉" : "Not Eligible"}</p>
    </>
  )

}

function App() {
  return (
    <>
      <EmployeeAward name={"Alice Tan"} years={2} />
      <EmployeeAward name={"Ben Wong"} years={6} />
      <EmployeeAward name={"Chloe Lim"} years={10} />
      <EmployeeAward name={"Daniel Lee"} years={4} />
    </>
  )

}

export default App;