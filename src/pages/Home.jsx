import profile from "../assets/saiii.jpeg";
function Home(){
  return(
    <section id="home" className="home">
      <div className="home-text">
        <h1>Hai , I am Mithun Sai Kumar Panigrahi</h1>
      </div>
      <div className="home-img">
        <img src={profile} alt="Mithun Sai" />
      </div>
    </section>
  );
}
export default Home;