type props = {
    defaultValue: string,
    setValue: Function

}

function CategoryOptions({ defaultValue, setValue }: props) {
    return (
    <div className="inputContainer">
        <label className="text">Category</label>
        <select  onChange={(e)=>setValue(e.target.value)} className="inputField" id="category" name="category">
          <option className="text" value="" selected disabled>{defaultValue? defaultValue : "Select a category"}</option>
            <option value="Rent">Rent</option>
            <option value="Utilities">Utilities</option>
            <option value="Groceries">Groceries</option>
            <option value="Transportation">Transportation</option>
            <option value="Income">Income</option>     
        </select>
    </div>

    );
}


export default CategoryOptions;