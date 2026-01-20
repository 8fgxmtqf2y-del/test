import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule,
  } from '@angular/material/dialog'

@Component({
  selector: 'app-dialog',
  imports: [
    FormsModule,
    MatDialogModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
  ],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {

  readonly dialogRef = inject(MatDialogRef<DialogComponent>);
  readonly data = inject(MAT_DIALOG_DATA)



onNoClick(): void{
  let returnData = ['ada', 'adadas'];
  this.dialogRef.close(returnData);
}

certain(){
  this.dialogRef.close('Allen');
}

cancel(){
  this.dialogRef.close();
}






// dialogRef.afterClosed().subscribe(res =>{
//       console.log(res)
//   });
// }



}
