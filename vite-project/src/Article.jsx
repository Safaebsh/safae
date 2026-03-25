export default function Article({ PersonName, email, loca, content = "no content provided", children}){
    console.log("the props are", {PersonName, email, loca, content, children});
    return (
        <>
        <div style={{background:"pink", boxShadow:"0px 10px 10px purple", margin:"25px", padding:"10px"}}>
            <h1>{PersonName}</h1>
            <h2>{email}</h2>
            <h3>{loca}</h3>
            <hr /><hr />
            <p>{children}</p>
        </div>
        </>
    )
}
