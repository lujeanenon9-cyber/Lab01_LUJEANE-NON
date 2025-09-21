
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes + 1

        }))


      },

      handleDislike: () => {
         this.setState((prevState) => ({
          dislikes: prevState.dislikes + 1

        }))
      
      
      
      
      }


    }
  }
  render() {
    return (
     <>
     <div className= 'content-rating'>
      <p>
  
         To create Lorem Ipsum text, I first need to generate 
         a block of the classic placeholder text. Then, I can 
         present it to you.Lorem ipsum dolor sit amet, consectetur 
         adipiscing elit. Sed non risus. Suspendisse lectus tortor,
          dignissim sit amet, pulvinar at, placerat id, est. Praesent
           egestas tristique nisl. Aliquam lorem ante, dapibus in, viverra quis, 
           feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. 
           Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur  nis
           i. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus,
            sem quam semper libero, sit amet adipiscing sem neque sed ipsummo




      </p>
      <div className= 'rating-buttons'>
        <button className="like-button" onClick={this.state.handleLike}>
          Like ({this.state.likes})
        </button>
         <button className="dislike-button" onClick={this.state.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>

      </div>
     </div>
     </>
    );
  }
}

export default ContentRating;
