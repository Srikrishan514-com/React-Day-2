function Card(props){
    console.log(props);
    let {name , url , p} = props;
    console.log(name);
    
    let div = {
        height:"350px",
        width:"250px",
        border:"2px solid black",
        padding:"20px",
        textAlign:"center",
        borderRadius:"15px"
    }
    let img ={
        height:"150px",
        width:"150px",
        border:"2px solid purple",
        borderRadius:"20px",
        objectFit:"cover",
        position:"relative",
        left:"20%"

    }
    let btn = { 
        padding:"10px 10px",
        // padding:"1opx 5px",
        width:"50%",
        // height:"70%",
        backgroundColor:"black",
        boxSizing : "borderBox",
        borderRadius:"15px",
        left:"20%",
        position:"Relative",
    }
    let para ={
        margin:"20px 0"
    }
    return(
        <>
        <div style={div}>
            <img style={img} src={url} alt="" />
            <h2>Name:{name}</h2>
            <p style={para}>{p}</p>
            <button style={btn}>See more...</button>
        </div>
        </>
    )
}
export default Card;