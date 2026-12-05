import{model,Schema} from 'mongoose';

const userSchema = new Schema({
  userName:{type:String,required:true,minLength:3,maxLength:20,trim:true},
  email:{type:String,required:true,unique:true},
  password:{
    type:String,
    minLength:6,
    required:function(){
    return this.provider ==='local';
  }
},
  provider:{type:String,default:'local',enum: ['local','google','facebook']},
  isVerified:{type:Boolean,default:false},
  isDeleted:{type:Boolean,default:false},
  profileImage:{type:String,required:false}
},{timestamps:true});

export const User = model('User',userSchema);
