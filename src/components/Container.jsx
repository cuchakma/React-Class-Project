const Container = ({listComponent, detailComponent}) => {
    return <div className="container">
            <main>
                {listComponent}
                {detailComponent}
            </main> 
          </div>
}

export default Container;