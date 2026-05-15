#include <iostream>
using namespace std;

void swapAlternate(int arr[], int size){
    for(int i=0; i<size; i+=2){
        if(i+1< size){
            swap(arr[i],arr[i+1]);
        }
    }
}


void printArray(int arr[], int n){
    for(int i=0; i<n; i++){
        cout << arr[i] << " ";
        cout << endl;
    }
}



int main(){


    int even[12]={2,15,25,25,16,45,8,6,2,3,-5,-12};
    int odd[6]={56,7,5,3,9,2};

    swapAlternate(even,12);
    printArray(even,12);




    return 0;


}
