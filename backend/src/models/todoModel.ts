import { DataTypes } from "sequelize"
import sequelize from "../../config/sequelize"

const Todo = sequelize.define("Todo",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey :true,
        autoIncrement : true
    },
    title :{
        type : DataTypes.STRING,
        allowNull :false
    },
    isCompleted : {
        type :DataTypes.BOOLEAN,
        defaultValue :false
    }
})

export default Todo;