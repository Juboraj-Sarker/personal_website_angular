import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email2',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './email2.component.html',
  styleUrl: './email2.component.css'
})
export class Email2Component {

  private myDate: Date = new Date();

  public firstName : any = "";
  public lastName : any = "";
  public universityName : any = "";
  public semester : any = "";
  public field : any = "";
  public researchArea : any = "";
  public researchArea2 : any = "";

  public emailSubject1 : any = "";
  public emailSubject2 : any = "";
  public emailTitle : any = "";
  public emailPara1 : any = "";
  public emailPara2 : any = "";
  public emailPara3 : any = "";
  public emailPara4 : any = "";
  public emailPara5 : any = "";

  public emailSignature1 : any = "";
  public emailSignature2 : any = "";
  public emailSignature3 : any = "";
  public emailSignature4 : any = "";
  public emailSignature5 : any = "";
  public emailSignature6 : any = "";
  public emailSignature7 : any = "";

  public constructor(){

  }

  public generateEmail(){
    var date1 = this.addDays(1);
    var date2= this.addDays(2);
    var date3 = this.addDays(3);

    this.emailSubject1 = "Subject 1: Prospective Graduate Student for " + this.semester + ".";
    this.emailSubject2 = "Subject 2: Interested Graduate student at your Department.";
    
    this.emailTitle = "Dear Professor " + this.lastName + ",";

    this.emailPara1 = "Hope you are well. My name is Juboraj Sarker, and I am very eager to pursue my Second Masters in " + this.field + " at the " + this.universityName + " from " + this.semester + " semester. I have completed my B.Sc. in Computer Science and Engineering from Daffodil International University (DIU) with a CGPA of 3.33 on a scale of 4.00 in January 2019, and completed my professional Masters in Computer Science from Jahangirnagar University under Professional Masters in Computer Science (PMSCS) Program with a CGPA of 3.88 on a scale of 4.00 (Class position within top 5%) in February 2022."
    

    this.emailPara2 = "Currently, I am working as an Assistant Maintenance Engineer in Dhaka North City Corporation (DNCC) in Dhaka, Bangladesh, a Government organization committed to essential municipal services, including waste management, infrastructure maintenance, public health, and urban development, to ensure a clean, safe, and efficient environment for residents in the northern areas of Dhaka city. Along with that, I assist DNCC by developing, maintaining, and optimizing digital solutions and systems to streamline municipal services, enhance data management, and improve public service efficiency.";
    
    
    this.emailPara3 = "Your publication regarding \"" + this.researchArea + "\" has greatly held my interest. Your research in \"" + this.researchArea2 + "\" has specially inspired me, and I am convinced that I can greatly enhance my potential and talent under your guidance. If you are taking new students, it would be an honor if you consider me.";

    this.emailPara4 = "I have attached my curriculum vitae and academic transcript for your kind consideration. I will be at your disposal if you need any kind of detailed information. Please let me know if any opportunity is present for me.";
    
    //this.emailPara5 = "I have attached my curriculum vitae and academic transcript for your kind consideration. I will be at your disposal if you need any kind of detailed information. Please let me know if any opportunity is present for me.";
    

    this.emailSignature1 = "------------------------------------------";
    this.emailSignature2 = "Warm regards,";
    this.emailSignature3 = "JUBORAJ SARKER";
    this.emailSignature4 = "Graduate Student, " + this.field;
    this.emailSignature5 = "Jahangirnagar University";
    this.emailSignature6 = "Email: juborajsarker001@gmail.com";
    this.emailSignature7 = "Website: www.juborajsarker.com";
  }


  private addDays(addDays : any){
    const monthNames = ["January", "Febeuary", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    this.myDate = new Date();
    this.myDate.setDate( this.myDate.getDate() + addDays );
    
    var day = this.myDate.getDate();
    var monthDigit = this.myDate.getMonth();
    var month = monthNames[monthDigit];
    return month + " " + day;
  }

}
