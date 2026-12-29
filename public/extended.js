import {referenceUI} from './reference.js';
import {training} from './training.js';
import {letterQuizzes} from './letter-quiz.js';
export function lessons(ctx){
 const ref=referenceUI(ctx);
 const drills=letterQuizzes({...ctx,ref});
 const train=training({...ctx,ref});
 return {ref,drills,train};
}
