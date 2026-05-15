#include <iostream>
using namespace std;

void printArray(int arr[],int n){
    for(int i=0; i<n; i++){
        cout<< arr[i] <<" ";

    }
    cout<< endl;



}
void swapalternate(int arr[] ,int n){
    for(int i=0; i<n; i+=2){
    if (i+1<n){
        swap(arr[i], arr[i+1]);
    }
 }

}

int main(){

    int even[8]={2,5,7,8,1,5,11,23};
    int odd[4]={5,7,2,9};

    
  swapalternate(even , 8);
  printArray(even, 8);

  cout<< endl;

  swapalternate(odd ,4);
  printArray(odd ,4);


    
}