import React, { Component } from 'react'
//import { connect } from 'react-redux';
import Alert from './Alert';
import './style.css';
class Clock extends Component {
    constructor(props){
        super(props);
        this.state={
            localMinutes:60,
            localSeconds:60
        }
    }
    componentDidMount(){
        this.clockF(); 
    }
    endTest =()=>{
        return Alert('error','Error!','Error');
    }

    clockF = ()=>{
        let c = setInterval(()=>{
            //console.log('i am done')
            let l = this.state.localMinutes;
            let s = this.state.localSeconds;
            if(l==0 && s==1){
                clearInterval(c);
                this.endTest();
            }
            else{
                if(s%60==0){
                    l=l-1;
                    s=60;
                }
                s=s-1;
               // console.log(l);
                this.setState({
                    localMinutes:l,
                    localSeconds:s
                })
            }
        },1000);
    }

    componentWillUnmount(){

    }

    render() {
        return (
            <div className="clock-wrapper">
                <div className="clock-container">{this.state.localMinutes} : {this.state.localSeconds}</div>
            </div>
        )
    }

}
export default Clock;