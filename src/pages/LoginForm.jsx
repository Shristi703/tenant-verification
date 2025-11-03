import React from 'react'

import 'bootstrap/dist/css/bootstrap.min.css';


export default function LoginForm(){
    return(
         

      <div className="container-fluid h-100 mt-5 w-auto bg-amber-50">
        <div className ="container shadow-lg w-25 p-5 bg-neutral-100">
            <form action = " ">


              <div className = "heading fs-4 fst-italic fw-bold">
                Welcome to the Tenant Verification
              </div>
              

                <div className = "titleline">
                  <p>
                     Welcome, please sign in to continue
                  </p>
                </div>


 <input class="form-control" type="text" value="Sign In With User Name" aria-label="readonly input example" readonly></input>


<div className='or mt-3 text-center'>Or</div>

<div className = "conta">
<div class="emails mb-1 mt-4">
  <label for="exampleFormControlInput1" class="form-label mb-0 ">Email</label>
  <input type="email" class="form-control mb-0 mt-2 text-start" id="exampleFormControlInput1" placeholder="name@email.com"></input>
</div>


<div class = "password mb-4">
<label for="inputPassword5" class="form-label mb-0 mt-2 ">Password</label>
<input type="password" id="inputPassword5" class="form-control mb-0 mt-2" aria-describedby="passwordHelpBlock"></input>
</div>
</div>


<div class="d-flex justify-content-between align-items-center mb-3 mt-3">
  <div class="form-check">
    <input class="form-check-input " type="checkbox" id="rememberMe"></input>
    <label class="form-check-label " for="rememberMe">
      Remember me
    </label>
  </div>
  <a href="#" class="text-decoration-none"><u>Forgot password?</u></a>
</div>

<div class="d-grid ">
  <button class="btn btn-primary mt-3" type="button">Sign In</button>
</div>


<div className = "text-center mt-3 ">
  <a href="#" class="text-decoration-none  mb-3"><u>Sign Up</u></a>
</div>
 </form>
 </div>

</div>
    );
};






