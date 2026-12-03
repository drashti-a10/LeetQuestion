/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    let adj = Array.from({length: numCourses}, () => []);

    for(let[course, prerequisite] of prerequisites) {
        adj[prerequisite].push(course);
    }

    let visited = new Array(numCourses).fill(false);
    let recPath = new Array(numCourses).fill(false);

    function dfs(curr){

        visited[curr] = true;
        recPath[curr] = true;
        for(let neighbor of adj[curr]){
         if(!visited[neighbor]){
              if(dfs(neighbor)){
                  return true;
              }
          }

         else if(recPath[neighbor]) {
                return true;
            }   
     }

        recPath[curr] = false;
        return false;

    }

    for(let i=0; i<numCourses; i++){
        if(!visited[i]){
            if(dfs(i)){
                return false;
            }
        }
    }
    return true;
};