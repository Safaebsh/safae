export default function Post({postName="No title" , postBody="No Body"}){
    return(
        <div  style={{padding:"10px" ,
            border:"solid teal 5px",
            margin:"25px",
            
        }}> 
            <h2>{postName}</h2>
            <hr />
            <p>{postBody}</p>
        </div>
    );
}