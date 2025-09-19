const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://amil:Amil1234@cluster0.vrpmvmv.mongodb.net/StdDB?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log('connected'))
    .catch(err => console.log(err))