import TagButton from "./TagButton";
export default function SideMenu() {
  const categories = [
  {
    uniqueId: 1,
    title: "Most Read",
    c: (
      <div>
        <span>🚀🚀🚀🚀🚀</span>
      </div>
    )
  },
  {
    uniqueId: 2,
    title: "Trending",
    c: (
      <div>
        <span>🔥🔥🔥🔥</span>
      </div>
    )
  },
  {
    uniqueId: 3,
    title: "New",
    c: (
      <> <h3> Click Here</h3>
        <span>💡</span></>
     
        
    )
  },
  {
    uniqueId: 4,
    title: "Recommended",
    c: (
     
        <div>
          <img style={{width:"100%", height:"50%"}} src="https://imgs.search.brave.com/XlnwOZNk_kpCoM56CZ9t8y-iNQIhq0KwmU7k3fd-SAM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9saDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tL1FY/eXROSEZIRmdJSHJ5/QzdNaDBGYklnWUtI/TnJNT0RrdnpRVDBp/SVYzdXUwQzlVdDlM/TklNNWY1aWN3eFQ5/cU1Td1lJaVIySGFC/QjQ1UzFuVzVxRGF4/S2F5d0tqYjJUc0U0/TE1CbU8tbE1ydlhP/cTRhNk09dzE0NDAt/aDgxMC1uLW51" alt="" />
        </div>
     
    )
  }
];
  const categoriesList = categories.map((cat)=>{
    return <TagButton key={cat.uniqueId} title={cat.title}>
    {cat.c}</TagButton>
  })
  return (
    <div
      style={{
        margin: "25px",
        border: "solid teal 5px"
      }}
    >
      {categoriesList}
     {/* <TagButton title="Most Read" > <div>
        <span>
          🚀🚀🚀🚀🚀
        </span>
      </div>
      </TagButton>
      <TagButton title="Trending" >
        <div>
          <img style={{width:"100%", height:"50%"}} src="https://imgs.search.brave.com/XlnwOZNk_kpCoM56CZ9t8y-iNQIhq0KwmU7k3fd-SAM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9saDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tL1FY/eXROSEZIRmdJSHJ5/QzdNaDBGYklnWUtI/TnJNT0RrdnpRVDBp/SVYzdXUwQzlVdDlM/TklNNWY1aWN3eFQ5/cU1Td1lJaVIySGFC/QjQ1UzFuVzVxRGF4/S2F5d0tqYjJUc0U0/TE1CbU8tbE1ydlhP/cTRhNk09dzE0NDAt/aDgxMC1uLW51" alt="" />
        </div>
      </TagButton>
      <TagButton title="New" >
        <h3> Click Here</h3>
        <span>💡</span>
      </TagButton>
      <TagButton title="Recommended" />
      <TagButton title="this is a test if i delete text  il vas desactiver si je garde le texte le boutton  iccan see he button " />
    */}</div>
  );
}