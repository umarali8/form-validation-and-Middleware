const express=require('express')
const app=express()
const {body, validationResult} = require('express-validator')

app.set('view engine', 'ejs')
app.use(express.json())
app.use(express.urlencoded({extended: true}))


var validationRegistration = [
    body('username')
        .notEmpty().withMessage("Username is required.")
        .isLength({ min:3}).withMessage("Username must be at least 3 character long.")
        .trim()
        .isAlpha().withMessage("Username must contain only letters.")
        .custom(value =>{
            if (value === 'admin'){
                throw new Error('username "admin" is not allowed.')
            }
            return true
        })
        .isLowercase(),

    body('useremail')
        .isEmail().withMessage("Please provide a validate Email Id.")
        .normalizeEmail(),
    
    body('userpass')
        .isLength({min:5, max:10}).withMessage("Username must be between 5 and 10 characters long")
        .isStrongPassword().withMessage("Password must be Strong"),
    

    body('userage')
        .isNumeric().withMessage("Please enter the correct age")
        .isInt({min:18}).withMessage("Age must be at least 18 years old. "),

    body('usercity')
        .isIn(['Karachi','Hyderabad','SBA','Sukkar'])
        .withMessage("City must be Karachi, Hyderabad, SBA, Sukkar")
]
    

app.get('/',(req,res)=>{
    res.render('myform',{errors:0})
})

app.post('/saveform',validationRegistration,(req,res)=>{
    const error = validationResult(req)
    if (error.isEmpty()){
        res.render(req.body)
    }

   res.render('myform', {errors:error.array()});
   
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${3000}`)
})