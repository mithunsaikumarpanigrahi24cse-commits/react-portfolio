import {useState} from "react";
function Contact() {
  const[form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function handleSubmit(e) {
    e.preventDefault();
    alert("Form has Submitted");
    setForm({ name: "", email: "", message: "" });
  }
  return (
    <section id="contact">
      <h2 className="you">Contact</h2>
      <div className="contact-info">
        <p>Email: mithunsaicse2024@gmail.com</p>
        <p>
          GitHub:{" "}
          <a href="https://github.com/mithunsaikumarpanigrahi24cse-commits" target="_blank">
            github.com/mithunsaikumar
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/in/mithunsaicse2024" target="_blank">
            linkedin.com/in/mithunsaikumar
          </a>
        </p>
        <p>
          LeetCode:{" "}
          <a href="https://leetcode.com/u/Mithun-Sai-Kumar-P/">leetcode.com/mithunsaikumar</a>
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2 className="you">Fill the Form to Contact Me  </h2>
  <input
    name="name"
    className="input-large"
    placeholder="Your Name"
    value={form.name}
    onChange={handleChange}
  />
 <input 
   phoneno="phoneno"
   className="input-large"
   placeholder="Your Phone Number"
   value={form.phoneno}
   onChange={handleChange}
   />
  <input
    name="email"
    className="input-large"
    placeholder="Your Email"
    value={form.email}
    onChange={handleChange}
  />

  <textarea
    name="message"
    className="input-large textarea-large"
    placeholder="Your Message"
    value={form.message}
    onChange={handleChange}
  />

  <button type="submit">SUBMIT</button>
</form>
    </section>
  );
}

export default Contact;