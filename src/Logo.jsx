import "./Web.css";
import { useState } from "react";
import Hero from "./hero.png"
import ICON from "./Social icons.jpg"


export function Logo() {
  return (
    <div>
    <div className="header">
      <div className="logo">Logo</div>
      <nav className="ul_li">
        <a href="#" className="li_about">About</a>
        <a href="#" className="li_work">Work</a>
        <a href="#" className="li_contact">Contact</a>
      </nav>
      </div>
    </div>
  )
}

export function Profile() {
  return (
  <div className="profile_container">
    <div className="bio_container">
      <div className="profile_info">
        <div className="profile_imgcont">
          <div className="profile_img">
            <img src={Hero} alt="hero" className="profile_img"/>
          </div>
          <div className="profile_info_text">
          <h4>Pablo Designero</h4>
          <span>Designer & Unicorn</span> <br />
          <span>Trainer</span>
          </div>
        </div>
      </div>
        <div className="profile_bio_text">
          <h3>Bio:</h3>
          <span>Father of 3 humans, 5 unicorns & 2 dogs, I design since I can remember it. I often get asked where I get my inspiration from: in everyday’s lil’ details. And sometimes in leftover food I find in my beard.</span>
      </div>
    </div>
  </div>
  )
}

export function Body() {
  return (
  <div className="body_container">
    <div className="body_text">
      <div className="body_upper">
            <span>When I was 5, I got adbucted by a unicorn family. When they returned me to earth, I joined a designer school. But, fo’ real, what I learned with my kidnaptive family really gave an edge to my creative language.</span>
      </div>
      <div className="body_lower">
        <div className="colored_text_1">
              <span>Being a human is way too complicated. Time to be a unicorn.</span>
        </div>
        <div className="colored_text_2">
              <span>Try it and you’ll see. Then your Figma files are just gonna fly in color, glitter, interactions and autolayout.</span>
        </div>
        <div className="colored_text_3">
              <span>Also, grow a beard. Check my bio if that is not clear.</span>
        </div>
        <div className="colored_text_4">
              <span>Available for projects, from Monday to Tuesday, mainy between 14 and 16. (Unless there is a unicorn race on TV - DUH -in that case, come back another day).
Projects include, RocknRoll covers, furniture refurbishing, Unicorn potty training and more.</span>
        </div>
      </div>
    </div>
  </div>
  )
}

export function Footer() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const handleName = (e) => {
    setName(e.target.value);
  }
  const handleEmail = (e) => {
    setEmail(e.target.value);
  }
  const handleMessage= (e) => {
    setMessage(e.target.value);
  }
  const submitButton = (e) => {
    e.preventDefault();
    alert(`Hello ${name} we got your message through ${email}`)
  }

  console.log(email)

  return (
  <div className="footer">
    <div className="footer_content">
      <div className="footer_info">
        <div className="footer_contact_info">
          <div className="footer_contact_info_text">
            <div className="footer_contact_info_header">
              <h3>Let’s work together</h3>
            </div>
            <div className="footer_contact_info_textcontent">
                  <span>This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com</span>
            </div>
          </div>
          <div className="footer_contact_info_socialicon">
                <img src={ICON} alt="social Icon"/>
          </div>
        </div>
        <div className="footer_textfield">
          <form className="footer_textfield_content">
            <div className="footer_textfield_input">
                  <input value={name} onChange={handleName} placeholder="Name" type="text" className="footer_textfield_input_text"/>
            </div>
            <div className="footer_textfield_input">
                  <input value={email} onChange={handleEmail} type="email" placeholder="email" className="footer_textfield_input_text"/>
            </div>
            <div className="footer_textfield_input_message">
                  <textarea value={message} onChange={handleMessage} placeholder="message" className="footer_textfield_input_text_message"/>
            </div>
            <div className="footer_textfield_button">
                <button onClick={submitButton} type="submit" className="footer_textfield_button_text">Submit</button>
            </div>
          </form>
          <div>{name}</div>
        </div>
      </div>
    </div>
  </div>
  )
}