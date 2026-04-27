import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Enquiry() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: ""
    });

    const [list, setList] = useState([]);


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

 
    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:8020/api/enquiry/insert", formData)
        .then(() => {
            alert("Saved!");
            setFormData({
                name: "",
                email: "",
                phone: "",
                message: ""
            });
            getData();
        })
        .catch(err => console.log(err));
    };

    const getData = () => {
        axios.get("http://localhost:8020/api/enquiry/view")
        .then(res => {
            setList(res.data.enquiry); // ✅ correct key
        });
    };

    useEffect(() => {
        getData();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Enquiry Form</h1>

            <form onSubmit={handleSubmit}>
                <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" /><br/><br/>
                <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" /><br/><br/>
                <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" /><br/><br/>
                <input name="message" value={formData.message} onChange={handleChange} placeholder="Message" /><br/><br/>

                <button type="submit">Submit</button>
            </form>

            <h2>Enquiry List</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Message</th>
                    </tr>
                </thead>

                <tbody>
                    {list.length > 0 ? (
                        list.map((item, i) => (
                            <tr key={i}>
                                <td>{item.name}</td>
                                <td>{item.email}</td>
                                <td>{item.phone}</td>
                                <td>{item.message}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">No Data</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}