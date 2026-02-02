function Input1()
{
  let item="Buy Milk";
  let date="4/12/2025";
  return <div className="container text-center">
      
      <div className="row">
        <div className="col-4">{item}</div>
        <div className="col-4">{date}</div>
        <div className="col-2"><button type="button" className="btn btn-outline-danger">Delete</button></div>
      </div>
    </div>
}

export default Input1;