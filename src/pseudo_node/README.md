# Pseudonode

Welcome! As you may know, writing JavaScript code as ES modules allows you to easily add NPM libraries to your code. However, the Cubic Combo Website can't use ES modules as that would require it to use a build step between each release, which only alemaninc seems to know how to do. So, we will use this folder to store the libraries we need!

To update a library, just copy and paste its source code into the file with its name. Thanks!

Note that unlike real NPM, pseudonode has no way of automatically resolving dependencies between libraries. So if you add something here and it depends on something else, you might be in trouble.