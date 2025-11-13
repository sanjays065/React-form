import React, { Component } from "react";

class Contact extends Component {
    constructor() {
        super();
    }
    state = {
        name: "",
        lastName: "",
        email: "",
        password: "",
        nameErr: "",
        lastNameErr: "",
        emailErr: "",
        passwordErr: "",
    };
    handlechange = (e) => {
        this.setState({ [e.target.id]: e.target.value })
    }
    handlesubmit = (e) => {
        e.preventDefault();


        let nameErr = ""
        let lastNameErr = ""
        let emailErr = ""
        let passwordErr = ""

        if (this.state.name.length < 4) {
            nameErr = "full name required"
        }
        if (!lastName || lastName.trim().length < 2) {
            lastNameErr = " lastname required"
        }
        if (!this.state.email.includes("@")) {
            emailErr = "email should include @gmail.com"
        }
        if (!this.state.password.includes("#")) {
            passwordErr = "password should include #"
        }
        if (nameErr || lastNameErr || emailErr || passwordErr) {
            this.setState({ nameErr, lastNameErr, emailErr, passwordErr })
        }
    }
    render() {
        return (
            <div className='container'>
                <h2>Contact Form</h2>
                <div className="row">
                    <div className="col-lg-4"></div>
                    <div className="col-lg-4">
                        <form action="" onSubmit={this.handlesubmit}>
                            <input type="text" className='form-control mb-2' placeholder='Enter your Name ' value={this.state.name} onChange={this.handlechange} id="name" />{
                                this.state.nameErr && <p>{this.state.nameErr}</p>
                            }
                            <input type="text" className='form-control mb-2' placeholder='Enter your lastname ' value={this.state.lastName} onChange={this.handlechange} id="lastName" />
                            {
                                this.state.lastNameErr && <p>{this.state.lastNameErr}</p>
                            }
                            <input type="text" className='form-control mb-2' placeholder='Enter your email ' value={this.state.email} onChange={this.handlechange} id="email" />
                            {
                                this.state.emailErr && <p>{this.state.emailErr}</p>
                            }
                            <input type="password" className='form-control mb-2' placeholder='Enter your password ' value={this.state.password} onChange={this.handlechange} id="password" />
                            {
                                this.state.passwordErr && <p>{this.state.passwordErr}</p>
                            }
                            <button className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                    <div className="col-lg-4"></div>
                </div>

            </div>
        )
    }
}

export default Contact


