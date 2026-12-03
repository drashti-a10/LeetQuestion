/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function(numCourses, prerequisites) {
    let adj = Array.from({length: numCourses}, () => []);

    for(let[course, prerequisite] of prerequisites){
        adj[prerequisite].push(course);
    }

    let visited = new Array(numCourses).fill(false);
    let recPath = new Array(numCourses).fill(false);

    let stack = [];

    function dfs(curr){
        visited[curr] = true;
        recPath[curr] = true;

        for(let neighbour of adj[curr]){
            if(!visited[neighbour]){
                if(dfs(neighbour)){
                    return true;
                }
            }

            else if(recPath[neighbour]){
                return true;
            }
        }

        recPath[curr] = false;
        stack.push(curr);
        return false;
    }

    for(let i = 0; i< numCourses; i++){
        if(!visited[i]){
            if(dfs(i)){
                return[];
            }
        }
    }

    let result = [];
    while(stack.length >0){
        result.push(stack.pop());
    }

    return result;
};